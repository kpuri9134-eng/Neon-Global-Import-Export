require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const Enquiry = require('./models/Enquiry');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '50kb' }));

const enquiryLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 30,
  message: { error: 'Too many requests. Please try again later.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    databaseConnected: mongoose.connection.readyState === 1,
  });
});

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
  try {
    const {
      source,
      enquiryType,
      transportMethod,
      originCountry,
      destinationCountry,
      productCategory,
      companyName,
      email,
      details,
    } = req.body || {};

    if (!enquiryType || !email || !details) {
      return res.status(400).json({ error: 'Enquiry type, email, and details are required.' });
    }
    if (!EMAIL_RE.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please provide a valid business email address.' });
    }

    if (mongoose.connection.readyState === 1) {
      const saved = await Enquiry.create({
        source: source === 'hero-panel' ? 'hero-panel' : 'global-cta',
        enquiryType: String(enquiryType).trim(),
        transportMethod: String(transportMethod || '').trim(),
        originCountry: String(originCountry || '').trim(),
        destinationCountry: String(destinationCountry || '').trim(),
        productCategory: String(productCategory || '').trim(),
        companyName: String(companyName || '').trim(),
        email: String(email).trim().toLowerCase(),
        details: String(details).trim(),
      });
      return res.status(201).json({
        mode: 'database',
        referenceId: saved._id,
        message: 'Enquiry recorded successfully.',
      });
    }

    return res.status(202).json({
      mode: 'demo',
      message: 'Backend running without MongoDB URI. Enquiry validated in demonstration mode.',
    });
  } catch (err) {
    console.error('Enquiry submission error:', err);
    return res.status(500).json({ error: 'Unable to process enquiry at this time.' });
  }
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('Connected to MongoDB');
    } catch (err) {
      console.warn('MongoDB unavailable; continuing in demo mode:', err.message);
    }
  } else {
    console.log('No MONGODB_URI configured; API will run in demonstration mode.');
  }
  app.listen(PORT, () => console.log(`NEON API server listening on port ${PORT}`));
}

start();
