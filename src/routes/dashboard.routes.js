import express from 'express'
import { getDashboard, getMonthlyTrends } from '../controllers/dashboard.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard analytics and trends
 */

/**
 * @swagger
 * /api/dashboard/getDashboard:
 *   get:
 *     summary: Get dashboard summary data
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary retrieved successfully
 *       403:
 *         description: Forbidden
 */
router.get('/getDashboard', verifyToken, allowRoles('ADMIN', 'ANALYST', 'VIEWER'), getDashboard)

/**
 * @swagger
 * /api/dashboard/getMonthlyTrend:
 *   get:
 *     summary: Get monthly financial trends
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly trends retrieved successfully
 *       403:
 *         description: Forbidden
 */
router.get('/getMonthlyTrend', verifyToken, allowRoles('ADMIN', 'ANALYST', 'VIEWER'), getMonthlyTrends)

export default router