import express from 'express'
import { createRecord ,getRecords,deleteRecord,updateRecord} from '../controllers/record.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'
import { allowRoles } from '../middleware/role.middleware.js'

const router = express.Router()

router.post('/createRecord', verifyToken,allowRoles('ADMIN','ANALYST'), createRecord)
router.get('/getRecord', verifyToken,allowRoles('ADMIN','ANALYST','VIEWER'), getRecords)
router.patch('/updateRecord/:id',verifyToken,allowRoles('ADMIN','ANALYST'),updateRecord)
router.delete('/deleteRecord/:id',verifyToken,allowRoles('ADMIN','ANALYST'),deleteRecord)
export default router