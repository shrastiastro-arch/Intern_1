# ⚡ Quick Start Guide

Get the HRMS application running in 5 minutes!

## Option 1: With Docker (Recommended for beginners)

### Step 1: Start Database
```bash
# Start PostgreSQL with Docker
docker-compose up -d

# Verify it's running
docker ps
```

### Step 2: Set up Backend
```bash
cd server
npm install
npm run prisma:generate
npm run db:push
npm run db:seed
npm run dev
```

### Step 3: Set up Frontend (New Terminal)
```bash
cd client
npm install
npm run dev
```

### Step 4: Access Application
- Open browser: http://localhost:5173
- Login: `admin@hrms.com` / `password123`

---

## Option 2: Without Docker

### Step 1: Install PostgreSQL
- **Windows**: https://www.postgresql.org/download/windows/
- **macOS**: `brew install postgresql@14 && brew services start postgresql@14`
- **Linux**: `sudo apt install postgresql && sudo systemctl start postgresql`

### Step 2: Create Database
```bash
# Login to PostgreSQL
psql -U postgres

# In psql prompt:
CREATE DATABASE hrms_db;
\q
```

### Step 3: Set up Backend
```bash
cd server
npm install
npm run prisma:generate
npm run db:push
npm run db:seed
npm run dev
```

### Step 4: Set up Frontend (New Terminal)
```bash
cd client
npm install
npm run dev
```

### Step 5: Access Application
- Open browser: http://localhost:5173
- Login: `admin@hrms.com` / `password123`

---

## 🎯 What's Next?

1. **Explore the Dashboard** - View real-time statistics
2. **Try Clock In/Out** - Track your work hours
3. **Apply for Leave** - Test the leave management system
4. **Manage Employees** - Add/edit employee records
5. **Generate Payroll** - Create payroll for the current month

---

## 🆘 Having Issues?

### Backend won't start
- Check PostgreSQL is running: `psql -U postgres -c "SELECT version();"`
- Verify DATABASE_URL in `server/.env`
- Try: `cd server && npm run prisma:generate`

### Frontend won't start
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check port 5173 is free

### Can't login
- Verify backend is running on port 3001
- Check browser console for errors
- Make sure you ran `npm run db:seed`

### Database connection error
- Ensure PostgreSQL is running
- Check DATABASE_URL format: `postgresql://USER:PASSWORD@localhost:5432/hrms_db`
- Try: `psql -U postgres hrms_db`

---

## 📚 Need More Help?

See the complete guide: [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)

---

**Happy coding! 🚀**
