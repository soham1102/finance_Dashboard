import express from 'express'
import { register,login, logout} from '../controllers/auth.controller.js'
import { verifyToken } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/register', register)
router.post('/login',login)
router.get('/profile', verifyToken, (req, res) => {
  res.json({
    message: 'Protected route accessed',
    user: req.user
  })
})
router.post('/logout',logout)
export default router