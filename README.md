# Finance Dashboard Backend

A robust, role-based backend API for a completely tailored Finance Dashboard using Node.js, Express, and MongoDB.

## 🚀 Features

- **JWT Authentication & Security:** Secure user login and protected API route access via JSON Web Tokens.
- **Role-Based Access Control (RBAC):** Built-in privileges to enforce permissions across modifying endpoints with three main roles: `ADMIN`, `ANALYST`, and `VIEWER`.
- **Advanced Dashboard Analytics:** Utilizes powerful MongoDB Aggregation pipelines to seamlessly calculate complex category breakdowns and calculate dynamically filtered monthly trends.
- **Performance Optimized Caching:** Built-in programmatic memory caching functionality with configured TTLs and intelligent cache invalidation to accelerate frequent statistical and trend-based dashboard readings.
- **Extensive RESTful System:** Feature-rich Record API interfaces allowing comprehensive filtering, pagination, updates, and creation capabilities.
- **Clean Architecture:** Ensures maximum scalability and readability by firmly separating routes, controllers, middleware, and business-logic services.

## 📋 Prerequisites

Make sure you have installed the following on your system:
- **Node.js** (v14 or higher)
- **MongoDB** (Local or Atlas Cluster)

## 🛠️ Installation & Setup

1. **Clone or Download the Repository:**
   ```bash
   git clone <repository-url>
   cd finance-dashboard-backend
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and define the following variables:
   ```env
   PORT=5001
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>
   JWT_SECRET=your_super_secret_jwt_key
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *Note: Using `npm start` will run the server using `node`, while `npm run dev` utilizes `nodemon` for auto-restarts upon edits.*

## 🛣️ API Endpoints Reference

### 🔐 Auth Routes (`/api/users`)
- `POST /register` - Register a new user
- `POST /login` - Sign in and receive a JWT token
- `POST /logout` - Terminates user session
- `GET /profile` - Retrieve logged-in basic user info

### 📁 Record Routes (`/api/records`)
*Protected by JWT Token verification & Role-Based limitations.*
- `POST /createRecord` - Create a new financial record **(Roles: ADMIN, ANALYST)**
- `GET /getRecord` - View paginated and filterable financial records **(Roles: ADMIN, ANALYST, VIEWER)**
- `PATCH /updateRecord/:id` - Manage data modifications to existing entries **(Roles: ADMIN, ANALYST)**
- `DELETE /deleteRecord/:id` - Remove records seamlessly **(Roles: ADMIN, ANALYST)**

*Supports Query Pagination/Filtering:* `?type=INCOME&category=Food&startDate=YYYY-MM-DD&page=1&limit=10`

### 📊 Dashboard Routes (`/api/dashboard`)
*Protected by Token check and RBAC validation. Results load balancing utilizes the internal Cache manager.*
- `GET /getDashboard` - Extracts cached global analytics overview (Income, Expense, Balance, Breakdown, **Recent Activity**)
- `GET /getMonthlyTrend` - Dynamically graphs monthly grouped metrics with support for query parameters.

### 🛡️ Admin Management Routes (`/api/admin`)
*Strictly guarded behind JWT tokens referencing the `ADMIN` role privilege pipeline.*
- `GET /getAllUsers` - Fetch an unfiltered list of all internal user profiles. 
- `PATCH /updateUser/:id` - Allows absolute management configuration over updating a target user's `role` (ADMIN, ANALYST, VIEWER) or `status` (ACTIVE, INACTIVE).

## 👥 Role Matrix Guide
- **`ADMIN`:** Complete system lifecycle capabilities. Allowed to modify records, view trends, and insert analytics.
- **`ANALYST`:** Identical permission range context as the administrator for tracking daily scopes.
- **`VIEWER`:** Data accessibility only. Strictly prevented from performing data alterations (Creation, Updates, Deletions).

## 📄 License
This package is open-source under the ISC License settings.
