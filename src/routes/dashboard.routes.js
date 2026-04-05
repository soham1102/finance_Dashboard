import express from 'express'
import { getDashboard, getMonthlyTrends } from '../controllers/dashboard.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

router.get('/getDashboard', verifyToken, allowRoles('ADMIN', 'ANALYST', 'VIEWER'), getDashboard)
router.get('/getMonthlyTrend', verifyToken, allowRoles('ADMIN', 'ANALYST', 'VIEWER'), getMonthlyTrends)

export default router