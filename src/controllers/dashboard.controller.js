import { getDashboardService ,getMonthlyTrendsService} from '../services/dashboard.service.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import { setCache,getCache } from '../utils/cache.js'

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id
    const cacheKey = `dashboard:${userId}`
    // first extract reponse from the cache if present
    const cachedData = getCache(cacheKey)
    if (cachedData) {
      return res.status(200).json(
        new ApiResponse(200, cachedData, 'Dashboard (cached)')
      )
    }
    // database hit
    const data = await getDashboardService(userId)
    // store in cache (60 sec)
    setCache(cacheKey, data, 60)
    res.status(200).json(
      new ApiResponse(200, data, 'Dashboard data fetched successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const getMonthlyTrends = async (req, res) => {
  try {
    const userId = req.user.id

    //  filters from query params
    const { startDate, endDate, category, type } = req.query

    const cacheKey = `trends:${userId}:${JSON.stringify(req.query)}`

    const cached = getCache(cacheKey)
    if (cached) {
      return res.status(200).json(
        new ApiResponse(200, cached, 'Trends (cached)')
      )
    }

    const trends = await getMonthlyTrendsService(userId, {
      startDate,
      endDate,
      category,
      type
    })

    setCache(cacheKey, trends, 60)

    res.status(200).json(
      new ApiResponse(
        200,
        trends,
        'Monthly trends fetched successfully'
      )
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(
        error.statusCode || 500,
        error.message || 'Failed to fetch monthly trends'
      )
    )
  }
}