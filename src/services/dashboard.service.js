import Record from '../models/record.model.js'
import mongoose from 'mongoose'

export const getDashboardService = async (userId) => {

  const stats = await Record.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId)
      }
    },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' }
      }
    }
  ])

  let totalIncome = 0
  let totalExpense = 0

  stats.forEach(item => {
    if (item._id === 'INCOME') totalIncome = item.total
    if (item._id === 'EXPENSE') totalExpense = item.total
  })

  const categoryBreakdown = await Record.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId)
      }
    },
    {
      $group: {
        _id: '$category',
        amount: { $sum: '$amount' }
      }
    }
  ])

  const recentActivity = await Record.find({ userId })
    .sort({ date: -1 })
    .limit(5)

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    categoryBreakdown,
    recentActivity
  }
}

export const getMonthlyTrendsService = async (userId, query) => {

  const { startDate, endDate, category, type } = query

  const matchStage = {
    userId: new mongoose.Types.ObjectId(userId)
  }

  // Apply filters
  if (startDate || endDate) {
    matchStage.date = {}
    if (startDate) matchStage.date.$gte = new Date(startDate)
    if (endDate) matchStage.date.$lte = new Date(endDate)
  }

  if (category) matchStage.category = category
  if (type) matchStage.type = type

  const monthlyTrends = await Record.aggregate([

    { $match: matchStage },

    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type'
        },
        total: { $sum: '$amount' }
      }
    },

    {
      $group: {
        _id: {
          year: '$_id.year',
          month: '$_id.month'
        },
        income: {
          $sum: {
            $cond: [{ $eq: ['$_id.type', 'INCOME'] }, '$total', 0]
          }
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ['$_id.type', 'EXPENSE'] }, '$total', 0]
          }
        }
      }
    },

    {
      $project: {
        _id: 0,
        month: {
          $concat: [
            { $toString: '$_id.year' },
            '-',
            {
              $cond: [
                { $lt: ['$_id.month', 10] },
                { $concat: ['0', { $toString: '$_id.month' }] },
                { $toString: '$_id.month' }
              ]
            }
          ]
        },
        income: 1,
        expense: 1
      }
    },

    {
      $sort: { month: 1 }
    }

  ])

  return monthlyTrends
}