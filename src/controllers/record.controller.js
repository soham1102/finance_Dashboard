import { createRecordService,getRecordsService,updateRecordService,deleteRecordService } from '../services/record.service.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import { deleteCache,clearUserMonthlyTrendsCache } from '../utils/cache.js'

export const createRecord = async (req, res) => {
  try {
    const userId = req.user.id   // from JWT middleware

    const record = await createRecordService(req.body, userId)

    deleteCache(`dashboard:${req.user.id}`)
    clearUserMonthlyTrendsCache(userId)

    res.status(201).json(
      new ApiResponse(201, record, 'Record created successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

// type=expense,category food 

export const getRecords = async (req, res) => {
  try {
    const userId = req.user.id

    const records = await getRecordsService(req.query, userId)

    res.status(200).json(
      new ApiResponse(200, records, 'Records fetched successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const updateRecord = async (req, res) => {
  try {
    const userId = req.user.id
    const recordId = req.params.id
    const updatedRecord = await updateRecordService(
      recordId,
      userId,
      req.body
    )

    // cache ko remove kruga updation kay baad
    deleteCache(`dashboard:${req.user.id}`)
    clearUserMonthlyTrendsCache(userId)

    console.log(req.user.role);

    res.status(200).json(
      new ApiResponse(200, updatedRecord, 'Record updated successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const deleteRecord = async (req, res) => {
  try {
    const userId = req.user.id
    const recordId = req.params.id
    
    await deleteRecordService(recordId, userId)
    // invalidate cache after delete
    deleteCache(`dashboard:${req.user.id}`)
    clearUserMonthlyTrendsCache(userId)

    res.status(200).json(
      // can be null
      new ApiResponse(200, {}, 'Record deleted successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}