#!/bin/bash

echo "========================================="
echo "🏢 HRMS Application Launcher"
echo "========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if PostgreSQL is running
echo "Checking PostgreSQL..."
if psql -U postgres -c "SELECT 1;" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ PostgreSQL is running${NC}"
else
    echo -e "${RED}❌ PostgreSQL is not running${NC}"
    echo "Please start PostgreSQL first:"
    echo "  macOS: brew services start postgresql@14"
    echo "  Linux: sudo systemctl start postgresql"
    echo "  Windows: Check Services"
    exit 1
fi

# Check if database exists
echo "Checking database..."
if psql -U postgres -lqt | cut -d \| -f 1 | grep -qw hrms_db; then
    echo -e "${GREEN}✅ Database 'hrms_db' exists${NC}"
else
    echo -e "${YELLOW}⚠️  Database 'hrms_db' not found. Creating...${NC}"
    createdb -U postgres hrms_db
    echo -e "${GREEN}✅ Database created${NC}"
fi

# Setup backend if needed
echo ""
echo "Setting up backend..."
cd /workspace/server

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing server dependencies...${NC}"
    npm install
fi

if [ ! -d "node_modules/.prisma" ]; then
    echo -e "${YELLOW}Generating Prisma client...${NC}"
    npm run prisma:generate
    
    echo -e "${YELLOW}Creating database tables...${NC}"
    npm run db:push
    
    echo -e "${YELLOW}Seeding database...${NC}"
    npm run db:seed
fi

echo -e "${GREEN}✅ Backend setup complete${NC}"

# Setup frontend if needed
echo ""
echo "Setting up frontend..."
cd /workspace/client

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing client dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}✅ Frontend setup complete${NC}"

# Instructions
echo ""
echo "========================================="
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "========================================="
echo ""
echo "To start the application, open TWO terminals:"
echo ""
echo -e "${YELLOW}Terminal 1 (Backend):${NC}"
echo "  cd /workspace/server"
echo "  npm run dev"
echo ""
echo -e "${YELLOW}Terminal 2 (Frontend):${NC}"
echo "  cd /workspace/client"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:5173 in your browser"
echo ""
echo -e "${GREEN}Login Credentials:${NC}"
echo "  Admin: admin@hrms.com / password123"
echo "  HR: hr@hrms.com / password123"
echo "  Employee: emily@hrms.com / password123"
echo ""
echo "========================================="
