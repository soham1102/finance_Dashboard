import express from 'express'
import userRoutes from './routes/user.routes.js'
import recordRoutes from './routes/record.routes.js'
import dashboardRoutes from './routes/dashboard.routes.js'
import adminRoutes from './routes/admin.routes.js'

const app = express()

import { setupSwagger } from './config/swagger.js'
setupSwagger(app)

app.use(express.json())

app.use('/api/users', userRoutes)
app.use('/api/records', recordRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/admin', adminRoutes)

export default app

// • Built a role-based finance dashboard backend using Node.js, Express, and MongoDB
// • Implemented JWT authentication and RBAC with Admin, Analyst, and Viewer roles
// • Designed REST APIs with filtering, pagination, and secure access control
// • Developed analytics using MongoDB aggregation (monthly trends, category breakdown)
// • Optimized performance using in-memory caching with TTL and cache invalidation strategy
// • Followed clean architecture with separation of controllers, services, and middleware