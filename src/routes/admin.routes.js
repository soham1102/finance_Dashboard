import express from 'express'
import { getAllUsers, updateUserStatusRole } from '../controllers/admin.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Administrative operations
 */

/**
 * @swagger
 * /api/admin/getAllUsers:
 *   get:
 *     summary: Get all users
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *       403:
 *         description: Forbidden (Admin only)
 */
router.get('/getAllUsers', verifyToken, allowRoles('ADMIN'), getAllUsers)

/**
 * @swagger
 * /api/admin/updateUser/{id}:
 *   patch:
 *     summary: Update user status or role
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *               role:
 *                 type: string
 *                 enum: [Admin, Analyst, Viewer]
 *     responses:
 *       200:
 *         description: User updated successfully
 *       403:
 *         description: Forbidden (Admin only)
 */
router.patch('/updateUser/:id', verifyToken, allowRoles('ADMIN'), updateUserStatusRole)

export default router
