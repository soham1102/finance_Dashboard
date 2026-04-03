import express from 'express'
import { getDashboard, getMonthlyTrends } from '../controllers/dashboard.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'

const router = express.Router()

router.get('/getDashboard', verifyToken, getDashboard)
router.get('/getMonthlyTrend',verifyToken,getMonthlyTrends)

export default router