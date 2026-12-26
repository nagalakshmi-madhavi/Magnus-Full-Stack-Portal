const express = require('express');
const { z } = require('zod');
const prisma = require('../prisma');
const authMiddleware = require('../middleware/auth.middleware');
const { COUNTRIES_AND_CITIES, SKILLS } = require('../data/constants');

const router = express.Router();

const employeeSchema = z.object({
  firstName: z.string().trim().min(2, 'First name must be at least 2 characters').max(60),
  lastName: z.string().trim().min(1, 'Last name is required').max(60),
  email: z.string().trim().email('Please provide a valid email address'),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,18}$/, 'Please provide a valid mobile number (7–18 digits)'),
  dob: z.string().trim().optional().nullable(),
  gender: z.enum(['Male', 'Female', 'Other']).default('Male'),
  address: z.string().trim().max(300).optional().nullable(),
  country: z.string().trim().max(80).optional().nullable(),
  city: z.string().trim().max(80).optional().nullable(),
  otherCity: z.string().trim().max(80).optional().nullable(),
  skills: z.array(z.string()).default([]),
});

function serializeEmployee(emp) {
  let parsedSkills = [];
  try {
    parsedSkills = typeof emp.skills === 'string' ? JSON.parse(emp.skills) : emp.skills || [];
    if (!Array.isArray(parsedSkills)) parsedSkills = [];
  } catch {
    parsedSkills = [];
  }
  return { ...emp, skills: parsedSkills };
}

router.use(authMiddleware);

// GET /api/employees/meta/options
router.get('/meta/options', (req, res) => {
  res.json({
    countries: Object.keys(COUNTRIES_AND_CITIES),
    citiesByCountry: COUNTRIES_AND_CITIES,
    skills: SKILLS,
  });
});

// GET /api/employees - List, search, filter, sort, paginate
router.get('/', async (req, res, next) => {
  try {
    const {
      name = '',
      mobile = '',
      country = '',
      skill = '',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = '1',
      limit = '6',
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 6));

    const allowedSort = ['id', 'firstName', 'lastName', 'email', 'country', 'createdAt'];
    const orderField = allowedSort.includes(sortBy) ? sortBy : 'createdAt';
    const orderDir = sortOrder === 'asc' ? 'asc' : 'desc';

    const where = {};
    const andClauses = [];

    if (name.trim()) {
      const term = name.trim();
      andClauses.push({
        OR: [
          { firstName: { contains: term } },
          { lastName: { contains: term } },
          { email: { contains: term } },
        ],
      });
    }
    if (mobile.trim()) andClauses.push({ mobile: { contains: mobile.trim() } });
    if (country.trim()) andClauses.push({ country: country.trim() });
    if (skill.trim()) andClauses.push({ skills: { contains: `"${skill.trim()}"` } });
    if (andClauses.length > 0) where.AND = andClauses;

    const [total, rows] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        orderBy: { [orderField]: orderDir },
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
      }),
    ]);

    return res.json({
      data: rows.map(serializeEmployee),
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
      },
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/employees/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid employee ID.' });
    const emp = await prisma.employee.findUnique({ where: { id } });
    if (!emp) return res.status(404).json({ message: 'Employee not found.' });
    return res.json({ data: serializeEmployee(emp) });
  } catch (err) {
    return next(err);
  }
});

// POST /api/employees
router.post('/', async (req, res, next) => {
  try {
    const parsed = employeeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message, errors: parsed.error.issues });
    }

    const data = parsed.data;
    const normalizedEmail = data.email.toLowerCase();

    const existing = await prisma.employee.findUnique({ where: { email: normalizedEmail } });
    if (existing) return res.status(409).json({ message: 'An employee with this email already exists.' });

    const employee = await prisma.employee.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: normalizedEmail,
        mobile: data.mobile,
        dob: data.dob || null,
        gender: data.gender,
        address: data.address || null,
        country: data.country || null,
        city: data.city === 'Other' ? 'Other' : data.city || null,
        otherCity: data.city === 'Other' ? data.otherCity || null : null,
        skills: JSON.stringify(data.skills),
      },
    });

    return res.status(201).json({
      message: 'Employee created successfully.',
      data: serializeEmployee(employee),
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/employees/:id
router.put('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid employee ID.' });

    const existing = await prisma.employee.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Employee not found.' });

    const parsed = employeeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message, errors: parsed.error.issues });
    }

    const data = parsed.data;
    const normalizedEmail = data.email.toLowerCase();

    if (normalizedEmail !== existing.email) {
      const duplicate = await prisma.employee.findUnique({ where: { email: normalizedEmail } });
      if (duplicate) return res.status(409).json({ message: 'Another employee already uses this email.' });
    }

    const updated = await prisma.employee.update({
      where: { id },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: normalizedEmail,
        mobile: data.mobile,
        dob: data.dob || null,
        gender: data.gender,
        address: data.address || null,
        country: data.country || null,
        city: data.city === 'Other' ? 'Other' : data.city || null,
        otherCity: data.city === 'Other' ? data.otherCity || null : null,
        skills: JSON.stringify(data.skills),
      },
    });

    return res.json({
      message: 'Employee updated successfully.',
      data: serializeEmployee(updated),
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/employees/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid employee ID.' });

    const existing = await prisma.employee.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Employee not found.' });

    await prisma.employee.delete({ where: { id } });
    return res.json({ message: 'Employee deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
