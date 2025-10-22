import { PrismaClient, UserRole, EmployeeStatus, EmployeeType, AttendanceStatus, LeaveStatus, LeaveType, PayrollStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import speakeasy from 'speakeasy';

const prisma = new PrismaClient();

const generateAvatar = (name: string): string => {
    const initials = (name || '?').trim().split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150"><rect width="100%" height="100%" fill="#3B82F6" /><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="60" font-family="sans-serif" font-weight="600">${initials}</text></svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

async function main() {
    console.log('🌱 Starting seed...');

    // Clear existing data
    await prisma.notification.deleteMany({});
    await prisma.holiday.deleteMany({});
    await prisma.payrollRecord.deleteMany({});
    await prisma.leaveBalance.deleteMany({});
    await prisma.leaveRequest.deleteMany({});
    await prisma.attendanceRecord.deleteMany({});
    await prisma.employee.deleteMany({});
    await prisma.department.deleteMany({});

    console.log('🧹 Cleared existing data');

    // Create Departments
    const departments = await Promise.all([
        prisma.department.create({
            data: { name: 'Engineering', managerId: null }
        }),
        prisma.department.create({
            data: { name: 'Human Resources', managerId: null }
        }),
        prisma.department.create({
            data: { name: 'Marketing', managerId: null }
        }),
        prisma.department.create({
            data: { name: 'Sales', managerId: null }
        }),
        prisma.department.create({
            data: { name: 'Finance', managerId: null }
        }),
    ]);

    console.log('✅ Created departments');

    // Create default password hash
    const salt = await bcrypt.genSalt(10);
    const defaultPasswordHash = await bcrypt.hash('password123', salt);

    // Create Employees
    const employees = [];
    
    // Admin User
    const admin = await prisma.employee.create({
        data: {
            name: 'Admin User',
            email: 'admin@hrms.com',
            passwordHash: defaultPasswordHash,
            role: UserRole.Admin,
            avatarUrl: generateAvatar('Admin User'),
            isMfaSetup: false,
            mfaSecret: speakeasy.generateSecret({ length: 20 }).base32,
            employeeId: 'EMP001',
            phone: '+1234567890',
            departmentId: departments[1].id, // HR
            joinDate: new Date('2020-01-01'),
            status: EmployeeStatus.Active,
            employeeType: EmployeeType.Permanent,
            salary: 120000,
        }
    });
    employees.push(admin);

    // HR User
    const hr = await prisma.employee.create({
        data: {
            name: 'Sarah Johnson',
            email: 'hr@hrms.com',
            passwordHash: defaultPasswordHash,
            role: UserRole.HR,
            avatarUrl: generateAvatar('Sarah Johnson'),
            isMfaSetup: false,
            mfaSecret: speakeasy.generateSecret({ length: 20 }).base32,
            employeeId: 'EMP002',
            phone: '+1234567891',
            departmentId: departments[1].id, // HR
            joinDate: new Date('2020-02-01'),
            status: EmployeeStatus.Active,
            employeeType: EmployeeType.Permanent,
            salary: 95000,
        }
    });
    employees.push(hr);

    // Manager
    const manager = await prisma.employee.create({
        data: {
            name: 'Michael Chen',
            email: 'manager@hrms.com',
            passwordHash: defaultPasswordHash,
            role: UserRole.Manager,
            avatarUrl: generateAvatar('Michael Chen'),
            isMfaSetup: false,
            mfaSecret: speakeasy.generateSecret({ length: 20 }).base32,
            employeeId: 'EMP003',
            phone: '+1234567892',
            departmentId: departments[0].id, // Engineering
            joinDate: new Date('2019-06-01'),
            status: EmployeeStatus.Active,
            employeeType: EmployeeType.Permanent,
            salary: 110000,
        }
    });
    employees.push(manager);

    // Update Engineering department manager
    await prisma.department.update({
        where: { id: departments[0].id },
        data: { managerId: manager.id }
    });

    // Regular Employees
    const employeeData = [
        { name: 'Emily Davis', email: 'emily@hrms.com', dept: 0, salary: 85000 },
        { name: 'James Wilson', email: 'james@hrms.com', dept: 0, salary: 90000 },
        { name: 'Lisa Anderson', email: 'lisa@hrms.com', dept: 2, salary: 75000 },
        { name: 'David Martinez', email: 'david@hrms.com', dept: 3, salary: 80000 },
        { name: 'Jennifer Taylor', email: 'jennifer@hrms.com', dept: 4, salary: 88000 },
        { name: 'Robert Brown', email: 'robert@hrms.com', dept: 0, salary: 92000 },
        { name: 'Maria Garcia', email: 'maria@hrms.com', dept: 2, salary: 78000 },
    ];

    let empId = 4;
    for (const empData of employeeData) {
        const emp = await prisma.employee.create({
            data: {
                name: empData.name,
                email: empData.email,
                passwordHash: defaultPasswordHash,
                role: UserRole.Employee,
                avatarUrl: generateAvatar(empData.name),
                isMfaSetup: false,
                mfaSecret: speakeasy.generateSecret({ length: 20 }).base32,
                employeeId: `EMP${String(empId).padStart(3, '0')}`,
                phone: `+123456789${empId}`,
                departmentId: departments[empData.dept].id,
                joinDate: new Date(2021, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                status: EmployeeStatus.Active,
                employeeType: EmployeeType.Permanent,
                salary: empData.salary,
            }
        });
        employees.push(emp);
        empId++;
    }

    console.log('✅ Created employees');

    // Create Leave Balances for all employees
    for (const emp of employees) {
        await prisma.leaveBalance.createMany({
            data: [
                { employeeId: emp.id, type: LeaveType.Annual, total: 20, used: Math.floor(Math.random() * 5), pending: 0 },
                { employeeId: emp.id, type: LeaveType.Sick, total: 10, used: Math.floor(Math.random() * 3), pending: 0 },
                { employeeId: emp.id, type: LeaveType.Casual, total: 5, used: Math.floor(Math.random() * 2), pending: 0 },
                { employeeId: emp.id, type: LeaveType.Unpaid, total: 99, used: 0, pending: 0 },
            ]
        });
    }

    console.log('✅ Created leave balances');

    // Create some sample attendance records for the last 30 days
    const today = new Date();
    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        date.setUTCHours(0, 0, 0, 0);

        // Skip weekends
        if (date.getDay() === 0 || date.getDay() === 6) continue;

        for (const emp of employees) {
            const random = Math.random();
            let status = AttendanceStatus.Present;
            let clockIn = null;
            let clockOut = null;
            let workHours = null;

            if (random > 0.9) {
                status = AttendanceStatus.Absent;
            } else if (random > 0.85) {
                status = AttendanceStatus.HalfDay;
                clockIn = new Date(date);
                clockIn.setHours(9, 0, 0, 0);
                clockOut = new Date(date);
                clockOut.setHours(13, 0, 0, 0);
                workHours = 4 * 60; // 4 hours in minutes
            } else {
                clockIn = new Date(date);
                clockIn.setHours(9, Math.floor(Math.random() * 30), 0, 0);
                clockOut = new Date(date);
                clockOut.setHours(17 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 60), 0, 0);
                workHours = Math.floor((clockOut.getTime() - clockIn.getTime()) / 60000);
            }

            await prisma.attendanceRecord.create({
                data: {
                    employeeId: emp.id,
                    date,
                    status,
                    clockIn,
                    clockOut,
                    workHours,
                }
            });
        }
    }

    console.log('✅ Created attendance records');

    // Create some leave requests
    const leaveRequests = [];
    for (let i = 0; i < 5; i++) {
        const emp = employees[Math.floor(Math.random() * employees.length)];
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 30) + 5);
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 5) + 1);
        const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

        await prisma.leaveRequest.create({
            data: {
                employeeId: emp.id,
                employeeName: emp.name,
                leaveType: [LeaveType.Annual, LeaveType.Sick, LeaveType.Casual][Math.floor(Math.random() * 3)],
                startDate,
                endDate,
                reason: 'Personal matters',
                status: [LeaveStatus.Pending, LeaveStatus.Approved, LeaveStatus.Rejected][Math.floor(Math.random() * 3)],
                days,
            }
        });
    }

    console.log('✅ Created leave requests');

    // Create holidays
    const currentYear = new Date().getFullYear();
    const holidays = [
        { date: new Date(currentYear, 0, 1), name: "New Year's Day" },
        { date: new Date(currentYear, 6, 4), name: 'Independence Day' },
        { date: new Date(currentYear, 8, 4), name: 'Labor Day' },
        { date: new Date(currentYear, 10, 23), name: 'Thanksgiving' },
        { date: new Date(currentYear, 11, 25), name: 'Christmas' },
    ];

    await prisma.holiday.createMany({
        data: holidays
    });

    console.log('✅ Created holidays');

    // Create payroll records for last 3 months
    const currentMonth = today.getMonth();
    const currentYearNum = today.getFullYear();
    
    for (let i = 0; i < 3; i++) {
        let month = currentMonth - i;
        let year = currentYearNum;
        
        if (month < 0) {
            month += 12;
            year -= 1;
        }

        for (const emp of employees) {
            const grossPay = emp.salary / 12;
            const basic = grossPay * 0.5;
            const hra = basic * 0.4;
            const special = grossPay - basic - hra;
            const providentFund = basic * 0.12;
            const tax = grossPay > 5000 ? (grossPay - 5000) * 0.1 : 0;
            const netPay = grossPay - providentFund - tax;

            await prisma.payrollRecord.create({
                data: {
                    employeeId: emp.id,
                    month,
                    year,
                    basic: parseFloat(basic.toFixed(2)),
                    allowances: { hra: parseFloat(hra.toFixed(2)), special: parseFloat(special.toFixed(2)) },
                    deductions: { tax: parseFloat(tax.toFixed(2)), providentFund: parseFloat(providentFund.toFixed(2)), absence: 0 },
                    grossPay: parseFloat(grossPay.toFixed(2)),
                    netPay: parseFloat(netPay.toFixed(2)),
                    status: i === 0 ? PayrollStatus.Generated : PayrollStatus.Paid,
                }
            });
        }
    }

    console.log('✅ Created payroll records');

    // Create notifications
    await prisma.notification.createMany({
        data: [
            {
                title: 'Welcome to HRMS',
                message: 'Your account has been created successfully.',
                timestamp: new Date(),
                read: false,
            },
            {
                title: 'System Maintenance',
                message: 'Scheduled maintenance on Sunday 2:00 AM - 4:00 AM.',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
                read: false,
            },
            {
                title: 'Holiday Announcement',
                message: 'Christmas holiday has been added to the calendar.',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
                read: true,
            }
        ]
    });

    console.log('✅ Created notifications');
    console.log('');
    console.log('🎉 Seed completed!');
    console.log('');
    console.log('📝 Test Accounts:');
    console.log('   Admin: admin@hrms.com / password123');
    console.log('   HR: hr@hrms.com / password123');
    console.log('   Manager: manager@hrms.com / password123');
    console.log('   Employee: emily@hrms.com / password123');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
