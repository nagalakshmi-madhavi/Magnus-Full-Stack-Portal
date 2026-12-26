require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const sampleEmployees = [
  {
    firstName: 'Aarav',
    lastName: 'Sharma',
    email: 'aarav.sharma@magnus.dev',
    mobile: '9876543210',
    dob: '1996-04-15',
    gender: 'Male',
    address: '42 Hi-Tech City Road, Madhapur',
    country: 'India',
    city: 'Hyderabad',
    skills: JSON.stringify(['Full Stack Developer', 'AWS', 'DevOps']),
  },
  {
    firstName: 'Priya',
    lastName: 'Nair',
    email: 'priya.nair@magnus.dev',
    mobile: '9845012345',
    dob: '1995-08-22',
    gender: 'Female',
    address: '108 Indiranagar 100ft Road',
    country: 'India',
    city: 'Bengaluru',
    skills: JSON.stringify(['QA-Automation', 'WebServices']),
  },
  {
    firstName: 'Liam',
    lastName: 'Carter',
    email: 'liam.carter@magnus.dev',
    mobile: '4155550192',
    dob: '1992-11-03',
    gender: 'Male',
    address: '500 Market Street, Suite 400',
    country: 'USA',
    city: 'San Francisco',
    skills: JSON.stringify(['AWS', 'DevOps', 'Middleware']),
  },
  {
    firstName: 'Sophia',
    lastName: 'Patel',
    email: 'sophia.patel@magnus.dev',
    mobile: '7700900412',
    dob: '1998-01-29',
    gender: 'Female',
    address: '14 Bishopsgate',
    country: 'UK',
    city: 'London',
    skills: JSON.stringify(['Full Stack Developer', 'WebServices']),
  },
  {
    firstName: 'Rohan',
    lastName: 'Verma',
    email: 'rohan.verma@magnus.dev',
    mobile: '9820112233',
    dob: '1994-06-11',
    gender: 'Male',
    address: '7B Hinjewadi Phase 2',
    country: 'India',
    city: 'Pune',
    skills: JSON.stringify(['Middleware', 'QA-Automation', 'DevOps']),
  },
  {
    firstName: 'Emily',
    lastName: 'Chen',
    email: 'emily.chen@magnus.dev',
    mobile: '6475550148',
    dob: '1997-03-09',
    gender: 'Female',
    address: '210 King Street West',
    country: 'Canada',
    city: 'Toronto',
    skills: JSON.stringify(['Full Stack Developer', 'AWS']),
  },
  {
    firstName: 'Vikram',
    lastName: 'Reddy',
    email: 'vikram.reddy@magnus.dev',
    mobile: '9701234567',
    dob: '1991-12-01',
    gender: 'Male',
    address: '88 Jubilee Hills',
    country: 'India',
    city: 'Hyderabad',
    skills: JSON.stringify(['DevOps', 'AWS', 'WebServices']),
  },
  {
    firstName: 'Maya',
    lastName: 'Iyer',
    email: 'maya.iyer@magnus.dev',
    mobile: '9940112299',
    dob: '1999-07-18',
    gender: 'Female',
    address: '19 OMR Sholinganallur',
    country: 'India',
    city: 'Chennai',
    skills: JSON.stringify(['QA-Automation', 'Full Stack Developer']),
  },
];

async function main() {
  const demoPassword = await bcrypt.hash('jobprogram', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'training@jalaacademy.com' },
    update: {},
    create: {
      name: 'JALA Demo Admin',
      email: 'training@jalaacademy.com',
      password: demoPassword,
      role: 'admin',
    },
  });

  console.log('Seeded demo user:', adminUser.email);

  let createdCount = 0;
  for (const emp of sampleEmployees) {
    const existing = await prisma.employee.findUnique({ where: { email: emp.email } });
    if (!existing) {
      await prisma.employee.create({ data: emp });
      createdCount++;
    }
  }

  console.log(`Seeded ${createdCount} new employees.`);
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

