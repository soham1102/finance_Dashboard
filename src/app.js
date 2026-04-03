import express from 'express'
import userRoutes from './routes/user.routes.js'

const app = express()

app.use(express.json())

app.use('/api/users', userRoutes)

export default app


// • Built a role-based finance dashboard backend using Node.js, Express, and MongoDB
// • Implemented JWT authentication and RBAC with Admin, Analyst, and Viewer roles
// • Designed REST APIs with filtering, pagination, and secure access control
// • Developed analytics using MongoDB aggregation (monthly trends, category breakdown)
// • Optimized performance using in-memory caching with TTL and cache invalidation strategy
// • Followed clean architecture with separation of controllers, services, and middleware