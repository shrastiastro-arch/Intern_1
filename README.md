# 🏢 HRMS - Human Resource Management System

A comprehensive, full-stack Human Resource Management System built with modern technologies.

## ✨ Features

- 👥 **Employee Management** - Complete CRUD operations for employee data
- 📊 **Dashboard** - Real-time insights and statistics
- ⏰ **Attendance Tracking** - Clock in/out with automatic work hours calculation
- 🏖️ **Leave Management** - Apply, approve, and track leave requests
- 💰 **Payroll System** - Automated payroll generation and management
- 🏢 **Department Management** - Organize employees by departments
- 🔐 **Authentication & MFA** - Secure JWT-based auth with optional 2FA
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 📈 **Reports & Analytics** - Comprehensive reporting system

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast builds
- Tailwind CSS for styling
- Axios for API calls

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL database
- JWT authentication
- bcrypt for password hashing
- Speakeasy for MFA

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository** (if using git)
   ```bash
   git clone <your-repo-url>
   cd workspace
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Set up PostgreSQL**
   ```bash
   # Create database
   createdb hrms_db
   
   # Or using psql
   psql -U postgres
   CREATE DATABASE hrms_db;
   \q
   ```

4. **Configure environment**
   ```bash
   # Server environment is already configured in server/.env
   # Update DATABASE_URL if needed:
   # DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hrms_db?schema=public"
   ```

5. **Initialize database**
   ```bash
   cd server
   npm run prisma:generate
   npm run db:push
   npm run db:seed
   ```

6. **Start the application**
   
   Terminal 1 (Backend):
   ```bash
   cd server
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd client
   npm run dev
   ```

7. **Access the app**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

### Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hrms.com | password123 |
| HR | hr@hrms.com | password123 |
| Manager | manager@hrms.com | password123 |
| Employee | emily@hrms.com | password123 |

## 📖 Documentation

For detailed setup instructions, troubleshooting, and deployment guide, see [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)

## 🏗️ Project Structure

```
workspace/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── types.ts     # Type definitions
│   └── package.json
│
├── server/              # Express backend
│   ├── src/
│   │   ├── controllers/ # Business logic
│   │   ├── routes/      # API routes
│   │   ├── middleware/  # Middleware functions
│   │   └── index.ts     # Entry point
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── seed.ts      # Seed data
│   └── package.json
│
└── README.md
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Multi-factor authentication (MFA)
- Role-based access control (RBAC)
- Protected API routes
- Secure password reset flow

## 🎯 Core Modules

1. **Authentication**
   - Login/Logout
   - Password reset
   - MFA setup and verification

2. **Employee Management**
   - Add/Edit/Delete employees
   - Employee profiles
   - Avatar uploads

3. **Attendance**
   - Clock in/out
   - Attendance history
   - Work hours tracking

4. **Leave Management**
   - Leave applications
   - Leave balances
   - Approval workflow

5. **Payroll**
   - Salary management
   - Payroll generation
   - Payment tracking

6. **Reports**
   - Employee reports
   - Attendance analytics
   - Leave statistics

## 🧪 Available Scripts

### Server
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with sample data
```

### Client
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🐳 Docker Support (Optional)

Create a `docker-compose.yml` for easy PostgreSQL setup:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: hrms_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Run: `docker-compose up -d`

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update profile
- `PUT /api/auth/me/password` - Change password

### Employee Endpoints
- `GET /api/employees` - List all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance Endpoints
- `GET /api/attendance/my` - Get my attendance
- `POST /api/attendance/clockin` - Clock in
- `POST /api/attendance/clockout` - Clock out

### Leave Endpoints
- `GET /api/leaves/my` - Get my leaves
- `POST /api/leaves` - Apply for leave
- `PUT /api/leaves/:id/action` - Approve/Reject leave

For complete API documentation, see [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md#-api-endpoints)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
2. Review the troubleshooting section
3. Open an issue on GitHub

## 🎉 Acknowledgments

Built with ❤️ using modern web technologies.

---

**Made with React, Express, Prisma, and PostgreSQL**
