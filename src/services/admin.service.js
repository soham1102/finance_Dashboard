import User from '../models/user.model.js'
import ApiError from '../utils/ApiError.js'

export const getAllUsersService = async () => {
  // Excluding password for security
  const users = await User.find({}).select('-password')
  return users
}

export const updateUserRoleStatusService = async (userId, updateData) => {
  const { role, status } = updateData

  const user = await User.findById(userId)

  if (!user) {
    throw new ApiError(404, 'User not found')
  }

  if (role) {
    if (!['ADMIN', 'ANALYST', 'VIEWER'].includes(role)) {
      throw new ApiError(400, 'Invalid role provided')
    }
    user.role = role
  }

  if (status) {
    if (!['ACTIVE', 'INACTIVE'].includes(status)) {
      throw new ApiError(400, 'Invalid status provided')
    }
    user.status = status
  }

  await user.save()

  // Return user without password
  const safeUser = user.toObject()
  delete safeUser.password
  
  return safeUser
}
