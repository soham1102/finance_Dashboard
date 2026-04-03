import app from './src/app.js'
import dotenv from 'dotenv'
import { connectDB } from './src/config/db.js'
import recordRoutes from './src/routes/record.routes.js'
import dashboardRoutes from './src/routes/dashboard.routes.js'

app.use('/api/records', recordRoutes)
app.use('/api/dashboard',dashboardRoutes)

dotenv.config()

connectDB()

const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})