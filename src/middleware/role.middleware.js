export const allowRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user.role
    console.log("Role:", userRole)
    console.log("Allowed:", allowedRoles)


    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: 'Access denied: insufficient permissions'
      })
    }

    next()
  }
}