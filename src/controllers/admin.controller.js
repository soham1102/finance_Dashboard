import { getAllUsersService, updateUserRoleStatusService } from '../services/admin.service.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'

export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersService()

    res.status(200).json(
      new ApiResponse(200, users, 'Users fetched successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}

export const updateUserStatusRole = async (req, res) => {
  try {
    const targetUserId = req.params.id

    // Prevent admin from accidentally demoting/deactivating themselves
    if (targetUserId === req.user.id) {
       return res.status(403).json(
         new ApiError(403, 'You cannot modify your own administrative account parameters.')
       )
    }

    const updateData = {
      role: req.body.role,
      status: req.body.status
    }

    const updatedUser = await updateUserRoleStatusService(targetUserId, updateData)

    res.status(200).json(
      new ApiResponse(200, updatedUser, 'User properties updated successfully')
    )

  } catch (error) {
    res.status(error.statusCode || 500).json(
      new ApiError(error.statusCode || 500, error.message)
    )
  }
}
