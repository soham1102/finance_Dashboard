import express from 'express'
import { createRecord ,getRecords,deleteRecord,updateRecord} from '../controllers/record.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial records management
 */

/**
 * @swagger
 * /api/records/createRecord:
 *   post:
 *     summary: Create a new financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *               - type
 *               - category
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Record created successfully
 *       400:
 *         description: Bad request
 *       403:
 *         description: Forbidden (Admin or Analyst only)
 */
router.post('/createRecord', verifyToken,allowRoles('ADMIN','ANALYST'), createRecord)

/**
 * @swagger
 * /api/records/getRecord:
 *   get:
 *     summary: Get financial records
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of records
 *       403:
 *         description: Forbidden
 */
router.get('/getRecord', verifyToken,allowRoles('ADMIN','ANALYST','VIEWER'), getRecords)

/**
 * @swagger
 * /api/records/updateRecord/{id}:
 *   patch:
 *     summary: Update a financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Record ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Record updated successfully
 *       403:
 *         description: Forbidden
 */
router.patch('/updateRecord/:id',verifyToken,allowRoles('ADMIN','ANALYST'),updateRecord)

/**
 * @swagger
 * /api/records/deleteRecord/{id}:
 *   delete:
 *     summary: Delete a financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Record ID
 *     responses:
 *       200:
 *         description: Record deleted successfully
 *       403:
 *         description: Forbidden
 */
router.delete('/deleteRecord/:id',verifyToken,allowRoles('ADMIN','ANALYST'),deleteRecord)
export default router