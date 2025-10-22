import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import speakeasy from 'speakeasy';

const prisma = new PrismaClient();

const generateAvatar = (name: string): string => {
    const initials = (name || '?').trim().split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150"><rect width="100%" height="100%" fill="#3B82F6" /><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="60" font-family="sans-serif" font-weight="600">${initials}</text></svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

async function main() {
    console.log('🌱 Seeding database...');

    // Create departments
    const departments = await Promise.all([
        prisma.department.create({
            data: {
                name: 'Human Resources',
            }
        }),
        prisma.department.create({
            data: {
                name: 'Engineering',
            }
        }),
        prisma.department.create({
            data: {
                name: 'Sales',
            }
        }),
        prisma.department.create({
            data: {
                name: 'Marketing',
            }
        }),
    ]);

    console.log('✅ Created departments');

    // Create employees
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    const employees = [
        {
            name: 'John Admin',
            email: 'admin@company.com',
            role: 'Admin',
            departmentId: departments[0].id,
            salary: 120000,
        },
        {
            name: 'Jane HR',
            email: 'hr@company.com',
            role: 'HR',
            departmentId: departments[0].id,
            salary: 80000,
        },
        {
            name: 'Bob Manager',
            email: 'manager@company.com',
            role: UserRole.Manager,
            departmentId: departments[1].id,
            salary: 100000,
        },
        {
            name: 'Alice Developer',
            email: 'alice@company.com',
            role: UserRole.Employee,
            departmentId: departments[1].id,
            salary: 90000,
        },
        {
            name: 'Charlie Sales',
            email: 'charlie@company.com',
            role: UserRole.Employee,
            departmentId: departments[2].id,
            salary: 70000,
        },
        {
            name: 'Diana Marketing',
            email: 'diana@company.com',
            role: UserRole.Employee,
            departmentId: departments[3].id,
            salary: 65000,
        },
    ];

    const createdEmployees = [];
    for (const emp of employees) {
        const mfaSecret = speakeasy.generateSecret({ length: 20 }).base32;
        
        const employee = await prisma.employee.create({
            data: {
                ...emp,
                passwordHash,
                mfaSecret,
                isMfaSetup: false,
                avatarUrl: generateAvatar(emp.name),
                employeeId: `EMP${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
                phone: `+1-555-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
                status: EmployeeStatus.Active,
                employeeType: EmployeeType.Permanent,
            }
        });

        // Create leave balances for each employee
        await prisma.leaveBalance.create({
            data: {
                employeeId: employee.id,
                annual: 20,
                sick: 10,
                casual: 5,
                unpaid: 0,
            }
        });

        createdEmployees.push(employee);
    }

    console.log('✅ Created employees and leave balances');

    // Update department managers
    await prisma.department.update({
        where: { id: departments[0].id },
        data: { managerId: createdEmployees[1].id } // Jane HR manages HR
    });

    await prisma.department.update({
        where: { id: departments[1].id },
        data: { managerId: createdEmployees[2].id } // Bob Manager manages Engineering
    });

    console.log('✅ Updated department managers');

    // Create some holidays
    const currentYear = new Date().getFullYear();
    const holidays = [
        { date: new Date(`${currentYear}-01-01`), name: 'New Year\'s Day' },
        { date: new Date(`${currentYear}-07-04`), name: 'Independence Day' },
        { date: new Date(`${currentYear}-12-25`), name: 'Christmas Day' },
        { date: new Date(`${currentYear}-11-24`), name: 'Thanksgiving' },
    ];

    for (const holiday of holidays) {
        await prisma.holiday.create({
            data: holiday
        });
    }

    console.log('✅ Created holidays');

    // Create some sample notifications
    for (const employee of createdEmployees) {
        await prisma.notification.create({
            data: {
                employeeId: employee.id,
                title: 'Welcome to HRMS',
                message: 'Welcome to the Human Resource Management System. Please update your profile and set up MFA for security.',
                read: false,
            }
        });
    }

    console.log('✅ Created notifications');

    console.log('🎉 Database seeded successfully!');
    console.log('\n📋 Test accounts:');
    console.log('Admin: admin@company.com / password123');
    console.log('HR: hr@company.com / password123');
    console.log('Manager: manager@company.com / password123');
    console.log('Employee: alice@company.com / password123');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });