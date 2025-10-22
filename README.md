# HRMS - Human Resource Management System

A full-stack Human Resource Management System built with React, Node.js, Express, PostgreSQL, and Prisma.

## 🚀 Features

- **Employee Management**: Add, edit, and manage employee records
- **Attendance Tracking**: Clock in/out functionality with work hours calculation
- **Leave Management**: Apply for leaves, approve/reject requests, track balances
- **Payroll System**: Generate payroll, calculate deductions and allowances
- **Department Management**: Organize employees by departments
- **Multi-Factor Authentication**: Secure login with TOTP-based MFA
- **Role-based Access Control**: Admin, HR, Manager, and Employee roles
- **Dashboard Analytics**: Visual insights into HR metrics
- **Notifications**: Real-time updates and alerts

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Axios** for API communication

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma** as ORM
- **PostgreSQL** database
- **JWT** for authentication
- **Speakeasy** for MFA
- **Bcrypt** for password hashing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v13 or higher) OR **Docker** for containerized database
- **Git**

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd hrms-fullstack-monorepo
```

### 2. Database Setup

#### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL container
docker-compose up -d postgres

# Wait for the database to be ready (check logs)
docker-compose logs -f postgres
```

#### Option B: Local PostgreSQL Installation

1. Install PostgreSQL on your system
2. Create a database named `hrms_db`
3. Update the `DATABASE_URL` in `/workspace/server/.env`

### 3. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env file with your database credentials

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# Seed the database with sample data
npx prisma db seed
```

### 4. Frontend Setup

```bash
# Navigate to client directory (from root)
cd client

# Install dependencies
npm install
```

### 5. Root Setup

```bash
# From the root directory
npm install
```

## 🚀 Running the Application

### Development Mode

#### Option 1: Run Both Frontend and Backend Together (Recommended)

```bash
# From the root directory
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend development server on `http://localhost:5173`

#### Option 2: Run Separately

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm run dev
```

### Production Mode

```bash
# Build the frontend
npm run build

# Start the production server
npm start
```

## 👥 Default Test Accounts

After seeding the database, you can use these test accounts:

| Role     | Email                | Password    |
|----------|---------------------|-------------|
| Admin    | admin@company.com   | password123 |
| HR       | hr@company.com      | password123 |
| Manager  | manager@company.com | password123 |
| Employee | alice@company.com   | password123 |

## 🔐 MFA Setup

1. Login with any test account
2. You'll be redirected to MFA setup page
3. Scan the QR code with an authenticator app (Google Authenticator, Authy, etc.)
4. Enter the 6-digit code to complete setup
5. Future logins will require MFA verification

## 📁 Project Structure

```
hrms-fullstack-monorepo/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utility functions
│   │   └── types.ts        # TypeScript types
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   └── db.ts          # Database connection
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Database seeding
│   └── package.json
├── docker-compose.yml      # PostgreSQL container
└── package.json           # Root package.json
```

## 🔧 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build the frontend for production
- `npm start` - Start the production server

### Server
- `npm run dev` - Start backend in development mode with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server

### Client
- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build locally

## 🗄️ Database Management

### Prisma Commands

```bash
cd server

# Generate Prisma client after schema changes
npx prisma generate

# Push schema changes to database
npx prisma db push

# View database in Prisma Studio
npx prisma studio

# Reset database (careful - deletes all data)
npx prisma db push --force-reset

# Seed database with sample data
npx prisma db seed
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/setup-mfa` - Setup MFA
- `POST /api/auth/verify-mfa` - Verify MFA token

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee (Admin/HR)
- `PUT /api/employees/:id` - Update employee (Admin/HR)
- `DELETE /api/employees/:id` - Delete employee (Admin)

### Attendance
- `GET /api/attendance` - Get all attendance records (Admin/HR/Manager)
- `GET /api/attendance/my` - Get my attendance records
- `POST /api/attendance/clockin` - Clock in
- `POST /api/attendance/clockout` - Clock out

### Leave Management
- `GET /api/leaves` - Get all leave requests (Admin/HR/Manager)
- `GET /api/leaves/my` - Get my leave requests
- `POST /api/leaves` - Submit leave request
- `PUT /api/leaves/:id/action` - Approve/reject leave request

### Payroll
- `GET /api/payroll` - Get all payroll records (Admin/HR)
- `GET /api/payroll/my` - Get my payroll records
- `POST /api/payroll/generate` - Generate payroll (Admin/HR)

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Multi-Factor Authentication**: TOTP-based MFA for enhanced security
- **Role-based Access Control**: Different permissions for different roles
- **Password Hashing**: Bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured CORS for secure cross-origin requests

## 🚨 Troubleshooting

### Database Connection Issues
1. Ensure PostgreSQL is running
2. Check database credentials in `.env` file
3. Verify database exists and is accessible

### Port Conflicts
- Backend runs on port 3001
- Frontend runs on port 5173
- PostgreSQL runs on port 5432
- Change ports in respective config files if needed

### MFA Issues
- Ensure system time is synchronized
- Check if authenticator app is using correct time
- Regenerate MFA secret if needed

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Prisma client and regenerate
cd server
rm -rf node_modules/.prisma
npx prisma generate
```

## 📝 Environment Variables

### Server (.env)
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/hrms_db"
JWT_SECRET="your-super-secret-jwt-key"
PORT=3001
NODE_ENV=development
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all dependencies are properly installed
4. Verify database connection and seeding

---

**Happy coding! 🎉**