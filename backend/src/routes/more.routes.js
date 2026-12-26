const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const prisma = require('../prisma');
const authMiddleware = require('../middleware/auth.middleware');
const { AUTOCOMPLETE_TAGS } = require('../data/constants');

const router = express.Router();

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    const uniqueName = `img-${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPG, PNG, GIF, WebP, SVG) are allowed.'));
    }
  },
});

// Public status code simulator for the "Links" More Menu page
router.get('/status/:code', (req, res) => {
  const code = parseInt(req.params.code, 10);
  const descriptions = {
    200: 'OK — The request succeeded.',
    301: 'Moved Permanently — Resource has a new permanent URI.',
    404: 'Not Found — The server could not find the requested resource.',
    500: 'Internal Server Error — Simulated server error for testing.',
  };
  const validCode = descriptions[code] ? code : 200;
  res.status(validCode).json({
    statusCode: validCode,
    description: descriptions[validCode],
    timestamp: new Date().toISOString(),
  });
});

// Protect remaining endpoints
router.use(authMiddleware);

// GET /api/more/tags?q=
router.get('/tags', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const matches = q
    ? AUTOCOMPLETE_TAGS.filter((tag) => tag.toLowerCase().includes(q))
    : AUTOCOMPLETE_TAGS;
  res.json({ tags: matches.slice(0, 15) });
});

// GET /api/more/images
router.get('/images', async (req, res, next) => {
  try {
    const images = await prisma.uploadedImage.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({
      data: images.map((img) => ({
        ...img,
        url: `/uploads/${img.filename}`,
      })),
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/more/images
router.post('/images', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please choose an image file to upload.' });
    }
    const title = String(req.body.title || '').trim() || req.file.originalname;

    const record = await prisma.uploadedImage.create({
      data: {
        title,
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
    });

    return res.status(201).json({
      message: 'Image uploaded successfully.',
      data: { ...record, url: `/uploads/${record.filename}` },
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/more/images/:id
router.delete('/images/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid image ID.' });
    }

    const existing = await prisma.uploadedImage.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Image not found.' });
    }

    const filePath = path.join(uploadsDir, existing.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await prisma.uploadedImage.delete({ where: { id } });
    return res.json({ message: 'Image deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;

