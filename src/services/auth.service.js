import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import ApiError from '../utils/ApiError.js'
import jwt from 'jsonwebtoken'

export const registerUser = async (data) => {
  const { name, email, password } = data

  // validation
  if (!name || !email || !password) {
    throw new ApiError(400, 'All fields are required')
  }

  // check if user exists
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    throw new ApiError(400, 'User already exists')
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword
  })

  return user
}

export const loginUser = async (email, password) => {
  // validate input
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required')
  }

  // check user
  const user = await User.findOne({ email })
  if (!user) {
    throw new ApiError(404, 'User not found')
  }

  // compare password
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials')
  }

  // generate token
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1h'
    }
  )

  return { user, token }
}
