import { registerUser,loginUser } from '../services/auth.service.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body)
    const userObj = user.toObject() // beacuse user ia a moongoose document
    const { password, ...safeUser } = userObj
    res.status(201).json(
      new ApiResponse(201, safeUser, 'User registered successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const { user, token } = await loginUser(email, password)

    // remove sensitive fields
    const userObj = user.toObject()
    const { password: pwd, __v, ...safeUser } = userObj

    res.status(200).json(
      new ApiResponse(
        200,
        {
          user: safeUser,
          token
        },
        'Login successful'
      )
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const logout = (req, res) => {
  res.status(200).json({
    statusCode: 200,
    message: 'Logout successful',
    success: true
  })
}