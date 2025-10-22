# ✅ Setup Verification Checklist

Use this checklist to verify your HRMS application setup is complete.

## 📋 Pre-Setup Verification

### Required Software
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] PostgreSQL 14+ installed (`psql --version`)
- [ ] PostgreSQL service running

---

## 🗄️ Database Setup Verification

### PostgreSQL
- [ ] PostgreSQL service is running
- [ ] Database `hrms_db` created
- [ ] Can connect to database: `psql -U postgres hrms_db`

### Test Connection
```bash
psql -U postgres -c "SELECT version();"
```
Expected: PostgreSQL version information

---

## 🔧 Backend Setup Verification

### File Structure
- [ ] `/workspace/server/src/routes/` contains 8 route files:
  - attendanceRoutes.ts
  - authRoutes.ts
  - departmentRoutes.ts ✅ (newly created)
  - employeeRoutes.ts ✅ (newly created)
  - holidayRoutes.ts
  - leaveRoutes.ts ✅ (newly created)
  - notificationRoutes.ts ✅ (newly created)
  - payrollRoutes.ts ✅ (newly created)

- [ ] `/workspace/server/prisma/` contains:
  - schema.prisma ✅ (newly created)
  - seed.ts ✅ (newly created)

- [ ] `/workspace/server/.env` exists and configured
- [ ] `/workspace/server/uploads/` directory exists

### Dependencies
```bash
cd /workspace/server
npm list express-async-handler
```
Expected: Should show version (not "empty")

### Prisma Setup
```bash
cd /workspace/server
npx prisma --version
```
Expected: Prisma version information

---

## 💻 Frontend Setup Verification

### File Structure
- [ ] `/workspace/client/src/types.ts` exists ✅ (newly created)
- [ ] `/workspace/client/src/services/api.ts` exists
- [ ] `/workspace/client/vite.config.ts` has proxy configuration

### Dependencies
```bash
cd /workspace/client
npm list axios
```
Expected: Should show axios version

---

## 🚀 Running the Application

### Step 1: Database Migration
```bash
cd /workspace/server
npm run prisma:generate
npm run db:push
npm run db:seed
```

#### Verify Success:
- [ ] No errors during `prisma:generate`
- [ ] Tables created successfully with `db:push`
- [ ] Seed data loaded (should see "🎉 Seed completed!")
- [ ] Test accounts created (10 employees)

#### Verify Database Data:
```bash
psql -U postgres hrms_db
\dt  -- List all tables
SELECT COUNT(*) FROM "Employee";  -- Should return 10
SELECT email FROM "Employee" WHERE role = 'Admin';  -- Should return admin@hrms.com
\q
```

### Step 2: Start Backend
```bash
cd /workspace/server
npm run dev
```

#### Verify Success:
- [ ] Server starts without errors
- [ ] Shows: "🚀 Server running on http://localhost:3001"
- [ ] No red error messages

#### Test Backend API:
```bash
# In a new terminal
curl http://localhost:3001/api
```
Expected: `{"message":"HRMS API is running..."}`

### Step 3: Start Frontend
```bash
cd /workspace/client
npm run dev
```

#### Verify Success:
- [ ] Vite starts without errors
- [ ] Shows: "Local: http://localhost:5173/"
- [ ] No compilation errors

---

## 🧪 Application Testing

### Test 1: Login
1. [ ] Open http://localhost:5173 in browser
2. [ ] Login page loads correctly
3. [ ] Login with `admin@hrms.com` / `password123`
4. [ ] Successfully redirected to dashboard
5. [ ] Dashboard shows employee statistics

### Test 2: Navigation
- [ ] Can navigate to Dashboard
- [ ] Can navigate to Employees page
- [ ] Can navigate to Departments page
- [ ] Can navigate to Attendance page
- [ ] Can navigate to Leave page
- [ ] Can navigate to Payroll page
- [ ] Can navigate to Profile page

### Test 3: Dashboard Features
- [ ] Employee count displays correctly (should show 10)
- [ ] Department count displays correctly (should show 5)
- [ ] Clock In/Out buttons are visible
- [ ] Attendance calendar loads
- [ ] Recent activity displays

### Test 4: Employee Management
1. [ ] Go to Employees page
2. [ ] Employee list loads (10 employees)
3. [ ] Can click on an employee to view details
4. [ ] Can search for employees
5. [ ] Can filter by department

### Test 5: Clock In/Out
1. [ ] Login as employee (`emily@hrms.com` / `password123`)
2. [ ] Go to Dashboard
3. [ ] Click "Clock In" button
4. [ ] Success message appears
5. [ ] Timer starts
6. [ ] Click "Clock Out" button
7. [ ] Work hours calculated and displayed

### Test 6: Leave Management
1. [ ] Login as employee
2. [ ] Go to Leave page
3. [ ] View leave balances (should show Annual: 20, Sick: 10, etc.)
4. [ ] Click "Apply for Leave"
5. [ ] Fill form and submit
6. [ ] Leave request appears in history

### Test 7: API Endpoints
Test with curl or Postman:

```bash
# Login (should return token)
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hrms.com","password":"password123"}'

# Get employees (use token from above)
curl http://localhost:3001/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'express-async-handler'"
Solution:
```bash
cd /workspace/server
npm install express-async-handler
```

### Issue: "Prisma Client did not initialize yet"
Solution:
```bash
cd /workspace/server
npm run prisma:generate
```

### Issue: Database connection refused
Solution:
1. Check PostgreSQL is running
2. Verify DATABASE_URL in .env
3. Test connection: `psql -U postgres`

### Issue: Port 3001 already in use
Solution:
```bash
# Find and kill process
lsof -ti:3001 | xargs kill -9  # macOS/Linux
# Or change PORT in server/.env
```

### Issue: Frontend can't connect to backend
Solution:
1. Verify backend is running on port 3001
2. Check vite.config.ts proxy settings
3. Check browser console for errors

---

## ✅ Final Verification

### Backend Checklist
- [ ] Server running on port 3001
- [ ] All 35 API endpoints accessible
- [ ] Database connected and populated
- [ ] No error messages in terminal

### Frontend Checklist
- [ ] App running on port 5173
- [ ] Can login successfully
- [ ] All pages load correctly
- [ ] No console errors in browser

### Database Checklist
- [ ] 10 employees created
- [ ] 5 departments created
- [ ] Attendance records present
- [ ] Leave balances initialized
- [ ] Payroll records generated

---

## 🎉 Success Indicators

You'll know everything is working when:

1. **Backend Terminal Shows:**
   ```
   🚀 Server running on http://localhost:3001
   ```

2. **Frontend Terminal Shows:**
   ```
   ➜  Local:   http://localhost:5173/
   ```

3. **Browser Shows:**
   - Login page at http://localhost:5173
   - Can login with admin@hrms.com
   - Dashboard displays with data

4. **Database Contains:**
   ```sql
   SELECT COUNT(*) FROM "Employee";  -- 10 rows
   SELECT COUNT(*) FROM "Department";  -- 5 rows
   SELECT COUNT(*) FROM "AttendanceRecord";  -- ~200 rows
   ```

---

## 📊 Quick Status Check

Run this command to check overall status:

```bash
cd /workspace

# Check backend files
echo "Backend Routes:" && ls -1 server/src/routes/ | wc -l

# Check Prisma files
echo "Prisma Files:" && ls -1 server/prisma/ | wc -l

# Check if PostgreSQL is running
echo "PostgreSQL:" && psql -U postgres -c "SELECT 'Connected';" 2>&1 | grep -q "Connected" && echo "✅ Running" || echo "❌ Not running"

# Check Node.js version
echo "Node.js:" && node --version

# Check npm packages
echo "Server packages:" && cd server && npm list --depth=0 2>/dev/null | grep -c "├──\|└──"
echo "Client packages:" && cd ../client && npm list --depth=0 2>/dev/null | grep -c "├──\|└──"
```

Expected output:
- Backend Routes: 8
- Prisma Files: 2
- PostgreSQL: ✅ Running
- Node.js: v18.x or higher
- Server packages: ~10
- Client packages: ~5

---

## 📞 Need Help?

If any step fails:
1. Check the error message carefully
2. Refer to IMPLEMENTATION_GUIDE.md
3. Check the troubleshooting section
4. Verify all prerequisites are installed

---

**Setup Complete!** 🎉

If all items are checked, your HRMS application is ready to use!
