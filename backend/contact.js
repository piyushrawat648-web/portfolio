import './load-env.js';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';

const MONGODB_URI = process.env.MONGODB_URI;
const emailConfigured = ['EMAIL_USER', 'PASS'].every(
  (key) => process.env[key]?.trim()
);
const transporter = emailConfigured
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.PASS,
      },
    })
  : null;

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
  },
  { timestamps: true }
);

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitLimit = 5;
const requestCounts = new Map();
let mongoConnectionPromise;

function isRateLimited(req, res) {
  const forwardedFor = req.headers['x-forwarded-for'];
  const clientIp = typeof forwardedFor === 'string'
    ? forwardedFor.split(',')[0].trim()
    : req.socket?.remoteAddress || 'unknown';
  const now = Date.now();

  for (const [ip, entry] of requestCounts) {
    if (entry.resetAt <= now) requestCounts.delete(ip);
  }

  let entry = requestCounts.get(clientIp);
  if (!entry) {
    if (requestCounts.size >= 5000) {
      requestCounts.delete(requestCounts.keys().next().value);
    }
    entry = { count: 0, resetAt: now + rateLimitWindowMs };
    requestCounts.set(clientIp, entry);
  }

  entry.count += 1;
  const remaining = Math.max(0, rateLimitLimit - entry.count);
  const resetSeconds = Math.ceil((entry.resetAt - now) / 1000);
  res.setHeader('RateLimit-Policy', `${rateLimitLimit};w=900`);
  res.setHeader('RateLimit', `"${rateLimitLimit}";r=${remaining};t=${resetSeconds}`);

  return entry.count > rateLimitLimit;
}

async function persistContact({ name, email, message }) {
  if (!MONGODB_URI) return;

  try {
    if (mongoose.connection.readyState !== 1) {
      if (!mongoConnectionPromise) {
        mongoConnectionPromise = mongoose.connect(MONGODB_URI);
      }
      await mongoConnectionPromise;
      mongoConnectionPromise = null;
    }

    await Contact.create({ name, email, message });
  } catch (error) {
    mongoConnectionPromise = null;
    console.error('Contact message persistence failed:', error.message);
  }
}

export default async function contactHandler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (isRateLimited(req, res)) {
    return res.status(429).json({ error: 'Too many messages sent. Please try again later.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  if (!validEmail) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (name.length > 100 || email.length > 200 || message.length > 3000) {
    return res.status(400).json({ error: 'The submitted message exceeds the allowed length.' });
  }

  if (!transporter) {
    return res.status(503).json({ error: 'Email service is not configured on the server.' });
  }

  try {
    await Promise.all([
      transporter.sendMail({
        from: { name: 'Piyush Rawat Portfolio', address: process.env.EMAIL_USER },
        to: email,
        subject: 'Thanks for contacting Piyush Rawat',
        text: `Hi ${name},\n\nThank you for reaching out through my portfolio. I have received your message and will get back to you soon.\n\nBest,\nPiyush Rawat`,
      }),
      transporter.sendMail({
        from: { name: 'Portfolio Contact Form', address: process.env.EMAIL_USER },
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: 'New portfolio contact form submission',
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    ]);

    await persistContact({ name, email, message });
    return res.status(201).json({ success: true });
  } catch (error) {
    console.error('Contact email delivery failed:', error.message);
    return res.status(502).json({ error: 'Unable to send contact emails. Please try again later.' });
  }
}
