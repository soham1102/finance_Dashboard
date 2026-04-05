import express from 'express'
import { getAllUsers, updateUserStatusRole } from '../controllers/admin.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

router.get('/getAllUsers', verifyToken, allowRoles('ADMIN'), getAllUsers)
router.patch('/updateUser/:id', verifyToken, allowRoles('ADMIN'), updateUserStatusRole)

export default router
