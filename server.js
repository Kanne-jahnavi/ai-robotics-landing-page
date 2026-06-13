const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store (MongoDB optional)
const enquiries = [];

// POST /api/enquiry
app.post('/api/enquiry', (req, res) => {
  const { name, email, phone } = req.body;

  // Validate required fields
  const errors = [];
  if (!name || name.trim() === '') errors.push('Name is required');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required');
  if (!phone || !/^\d{10}$/.test(phone.replace(/\s+/g, ''))) errors.push('Valid 10-digit phone number is required');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const enquiry = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    createdAt: new Date().toISOString(),
  };

  enquiries.push(enquiry);
  console.log('New enquiry:', enquiry);

  return res.status(201).json({
    success: true,
    message: 'Registration successful! We will contact you soon.',
    data: { id: enquiry.id, name: enquiry.name },
  });
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
