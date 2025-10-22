# HRMS Application - Implementation Guide

## 🎯 Overview

This is a full-stack Human Resource Management System (HRMS) built with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + MFA (Multi-Factor Authentication)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **PostgreSQL** (v14 or higher)
   - **Windows**: Download from https://www.postgresql.org/download/windows/
   - **macOS**: `brew install postgresql@14`
   - **Linux**: `sudo apt-get install postgresql postgresql-contrib`
   - Verify: `psql --version`

4. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

---

## 🚀 Step-by-Step Implementation

### Step 1: Set Up PostgreSQL Database

#### 1.1 Start PostgreSQL Service

**Windows:**
- PostgreSQL should start automatically after installation
- If not, open Services and start "postgresql-x64-14"

**macOS:**
```bash
brew services start postgresql@14
```

**Linux:**
```bash
sudo systemctl start postgresql
sudo systemctl enable postgresql  # Auto-start on boot
```

#### 1.2 Create Database

Open your terminal and run:

```bash
# Login to PostgreSQL (default user is 'postgres')
sudo -u postgres psql

# Or on Windows (in Command Prompt):
psql -U postgres

# Once in psql prompt, create the database:
CREATE DATABASE hrms_db;

# Create a user (optional, if you want a dedicated user):
CREATE USER hrms_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE hrms_db TO hrms_user;

# Exit psql
\q
```

#### 1.3 Configure Database Connection

Edit `/workspace/server/.env` file (already created) and update if needed:

```env
# Database - Update these values if you changed defaults
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hrms_db?schema=public"

# If you created a custom user:
# DATABASE_URL="postgresql://hrms_user:your_secure_password@localhost:5432/hrms_db?schema=public"

# Server
PORT=3001

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRE="30d"
```

**Important**: For production, change the `JWT_SECRET` to a strong random string!

---

### Step 2: Install Dependencies

#### 2.1 Install Server Dependencies

```bash
cd /workspace/server
npm install
```

This will install:
- Express.js (web framework)
- Prisma (ORM)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- And other required packages

#### 2.2 Install Client Dependencies

```bash
cd /workspace/client
npm install
```

This will install:
- React (UI library)
- Axios (HTTP client)
- Tailwind CSS (styling)
- Vite (build tool)
- And other required packages

---

### Step 3: Set Up Database Schema

```bash
cd /workspace/server

# Generate Prisma Client
npm run prisma:generate

# Create database tables
npm run db:push

# Seed the database with sample data
npm run db:seed
```

**What happens during seeding:**
- Creates 5 departments (Engineering, HR, Marketing, Sales, Finance)
- Creates test users with different roles
- Creates sample attendance records for the last 30 days
- Creates leave balances for all employees
- Creates sample leave requests
- Creates payroll records for the last 3 months
- Creates holidays and notifications

**Test Accounts Created:**
- **Admin**: admin@hrms.com / password123
- **HR**: hr@hrms.com / password123
- **Manager**: manager@hrms.com / password123
- **Employee**: emily@hrms.com / password123

---

### Step 4: Start the Application

You'll need **two terminal windows** - one for the backend and one for the frontend.

#### 4.1 Start Backend Server (Terminal 1)

```bash
cd /workspace/server
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3001
```

**Keep this terminal running.**

#### 4.2 Start Frontend Development Server (Terminal 2)

```bash
cd /workspace/client
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Keep this terminal running too.**

---

### Step 5: Access the Application

1. Open your browser and go to: **http://localhost:5173**
2. You'll see the login page
3. Use one of the test accounts to log in:
   - Email: `admin@hrms.com`
   - Password: `password123`

---

## 🎯 Features Overview

### 1. **Dashboard**
- View employee statistics
- Live work timer with clock in/out
- Attendance calendar
- Department distribution
- Activity feed

### 2. **Employee Management**
- View all employees
- Add/Edit/Delete employees
- Upload profile pictures
- Manage employee details

### 3. **Department Management**
- Create and manage departments
- Assign department managers
- View department statistics

### 4. **Attendance Tracking**
- Clock in/out functionality
- View attendance history
- Manual attendance marking (for HR/Admin)
- Attendance reports

### 5. **Leave Management**
- Apply for leave
- View leave balance
- Approve/Reject leave requests (Manager/HR)
- Track leave history

### 6. **Payroll**
- Generate monthly payroll
- View salary breakdowns
- Mark payroll as paid
- Payroll history

### 7. **Profile Management**
- Update personal information
- Change password
- Upload avatar
- Set up MFA (Multi-Factor Authentication)

### 8. **Reports**
- Employee reports
- Attendance reports
- Leave reports
- Payroll reports

---

## 🔧 Troubleshooting

### Issue: Cannot connect to database

**Solution:**
1. Check if PostgreSQL is running:
   ```bash
   # macOS/Linux:
   sudo systemctl status postgresql
   
   # Windows: Check Services
   ```

2. Verify database exists:
   ```bash
   psql -U postgres -l
   ```

3. Check DATABASE_URL in `.env` file matches your PostgreSQL setup

### Issue: Port already in use

**Solution:**
1. Backend (port 3001):
   ```bash
   # Find process using port 3001
   lsof -i :3001  # macOS/Linux
   netstat -ano | findstr :3001  # Windows
   
   # Kill the process or change PORT in .env
   ```

2. Frontend (port 5173):
   ```bash
   # Change port in client/vite.config.ts
   server: { port: 5174 }
   ```

### Issue: Prisma Client not generated

**Solution:**
```bash
cd /workspace/server
npm run prisma:generate
```

### Issue: npm install fails

**Solution:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete node_modules and package-lock.json:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## 📦 Project Structure

```
/workspace
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   └── types.ts       # TypeScript type definitions
│   ├── package.json
│   └── vite.config.ts
│
├── server/                # Backend Express application
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth middleware
│   │   └── index.ts       # Server entry point
│   ├── prisma/
│   │   ├── schema.prisma  # Database schema
│   │   └── seed.ts        # Database seeding
│   ├── uploads/           # File uploads storage
│   ├── .env              # Environment variables
│   └── package.json
│
└── types.ts              # Shared type definitions
```

---

## 🔐 Security Notes

### For Development:
- Default password for all test accounts: `password123`
- JWT_SECRET is a placeholder - this is fine for development

### For Production:
1. **Change JWT_SECRET** to a strong random string:
   ```bash
   # Generate a secure secret
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **Use environment variables** - never commit `.env` to git

3. **Change default passwords** for all accounts

4. **Use HTTPS** in production

5. **Enable MFA** for admin accounts

6. **Set up proper CORS** in production:
   ```typescript
   app.use(cors({
     origin: 'https://yourdomain.com',
     credentials: true
   }));
   ```

---

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update profile
- `PUT /api/auth/me/password` - Change password
- `POST /api/auth/setup-mfa` - Setup MFA
- `POST /api/auth/verify-mfa` - Verify MFA

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `POST /api/employees/avatar` - Upload avatar

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Attendance
- `GET /api/attendance` - Get all attendance
- `GET /api/attendance/my` - Get my attendance
- `POST /api/attendance/clockin` - Clock in
- `POST /api/attendance/clockout` - Clock out
- `PUT /api/attendance/status` - Update attendance status

### Leave
- `GET /api/leaves` - Get all leave requests
- `GET /api/leaves/my` - Get my leave requests
- `POST /api/leaves` - Submit leave request
- `PUT /api/leaves/:id/action` - Approve/Reject leave
- `GET /api/leaves/balances` - Get all leave balances
- `GET /api/leaves/balances/my` - Get my leave balance

### Payroll
- `GET /api/payroll` - Get all payroll
- `GET /api/payroll/my` - Get my payroll
- `POST /api/payroll/generate` - Generate payroll
- `POST /api/payroll/:id/mark-paid` - Mark as paid

### Holidays
- `GET /api/holidays` - Get all holidays

### Notifications
- `GET /api/notifications` - Get notifications

---

## 🧪 Testing the Application

### 1. Login Flow
1. Go to http://localhost:5173
2. Login with `admin@hrms.com` / `password123`
3. You should be redirected to the dashboard

### 2. Clock In/Out
1. Login as an employee
2. Go to Dashboard
3. Click "Clock In" button
4. Wait a few minutes
5. Click "Clock Out" button
6. Check attendance page to see the record

### 3. Leave Application
1. Login as an employee
2. Go to Leave page
3. Click "Apply for Leave"
4. Fill in the form and submit
5. Login as manager/HR to approve/reject

### 4. Employee Management
1. Login as admin or HR
2. Go to Employees page
3. Click "Add Employee"
4. Fill in the form and create

### 5. Payroll Generation
1. Login as admin or HR
2. Go to Payroll page
3. Click "Generate Payroll"
4. Select month and year
5. View generated records

---

## 🔄 Database Migrations

### Reset Database (WARNING: Deletes all data!)
```bash
cd /workspace/server
npx prisma migrate reset
npm run db:seed
```

### Create New Migration
```bash
cd /workspace/server
npx prisma migrate dev --name your_migration_name
```

### View Database in Prisma Studio
```bash
cd /workspace/server
npx prisma studio
```
Opens a GUI at http://localhost:5555 to view/edit database

---

## 🌐 Deployment

### Deploy Backend (Example with Heroku)
1. Install Heroku CLI
2. Create Heroku app
3. Add PostgreSQL addon
4. Set environment variables
5. Deploy:
   ```bash
   cd /workspace/server
   git init
   heroku git:remote -a your-app-name
   git add .
   git commit -m "Deploy"
   git push heroku main
   ```

### Deploy Frontend (Example with Vercel)
1. Install Vercel CLI: `npm i -g vercel`
2. Build frontend:
   ```bash
   cd /workspace/client
   npm run build
   ```
3. Deploy:
   ```bash
   vercel --prod
   ```
4. Update API baseURL in `client/vite.config.ts` to your backend URL

---

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check terminal for error messages
4. Ensure both frontend and backend are running
5. Verify database connection

---

## 🎉 Success!

If everything is working:
- ✅ Backend running on http://localhost:3001
- ✅ Frontend running on http://localhost:5173
- ✅ Can login with test accounts
- ✅ All features are accessible

**You're all set! Happy coding! 🚀**

---

## 📝 Default Credentials Reference

### Admin Access
- Email: `admin@hrms.com`
- Password: `password123`
- Role: Admin (Full access)

### HR Access
- Email: `hr@hrms.com`
- Password: `password123`
- Role: HR (Employee, Leave, Payroll management)

### Manager Access
- Email: `manager@hrms.com`
- Password: `password123`
- Role: Manager (Team management, Leave approval)

### Employee Access
- Email: `emily@hrms.com`
- Password: `password123`
- Role: Employee (Limited access)

**Note**: Change these passwords after first login in a production environment!
