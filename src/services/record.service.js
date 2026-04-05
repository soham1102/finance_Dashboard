import Record from '../models/record.model.js'
import ApiError from '../utils/ApiError.js'

export const createRecordService = async (data, userId) => {
  const { amount, type, category, date, note } = data

  // validation
  if (!amount || !type || !category) {
    throw new ApiError(400, 'Amount, type and category are required')
  }

  // create record
  const record = await Record.create({
    userId,
    amount,
    type,
    category,
    date,
    note
  })

  return record
}

// type=expense/income category=food or any thing
export const getRecordsService = async (query, userId) => {
  const { type, category, startDate, endDate, page = 1, limit = 10 } = query

  let filter = {
    userId
  }

  // filter by type
  if (type) {
    filter.type = type
  }

  // filter by category
  if (category) {
    filter.category = category
  }

  // filter by date range
  if (startDate || endDate) {
    filter.date = {}

    if (startDate) {
      filter.date.$gte = new Date(startDate)
    }

    if (endDate) {
      filter.date.$lte = new Date(endDate)
    }
  }

  const pageNumber = parseInt(page, 10)
  const limitNumber = parseInt(limit, 10)
  const skip = (pageNumber - 1) * limitNumber

  const total = await Record.countDocuments(filter)
  const records = await Record.find(filter)
    .sort({ date: -1 })
    .skip(skip)
    .limit(limitNumber)

  return {
    records,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      pages: Math.ceil(total / limitNumber)
    }
  }
}

export const updateRecordService = async (recordId, userId, data) => {
  const record = await Record.findById(recordId)

  if (!record) {
    throw new ApiError(404, 'Record not found')
  }

  // ownership check
  if (record.userId.toString() !== userId) {
    throw new ApiError(403, 'Unauthorized to update this record')
  }

  // update fields
  const { amount, type, category, date, note } = data

  if (amount !== undefined) record.amount = amount
  if (type) record.type = type
  if (category) record.category = category
  if (date) record.date = date
  if (note) record.note = note

  await record.save()

  return record
}

export const deleteRecordService = async (recordId, userId) => {
  const record = await Record.findById(recordId)

  if (!record) {
    throw new ApiError(404, 'Record not found')
  }

  //  ownership check
  if (record.userId.toString() !== userId) {
    throw new ApiError(403, 'Unauthorized to delete this record')
  }

  await record.deleteOne()

  return true
}