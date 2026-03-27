const express = require('express');
const { Contact } = require('../models');

const router = express.Router();

// ─── POST /api/contact ───
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const inquiry = await Contact.create({ name, email, subject, message });

    res.status(201).json({
      message: 'Your inquiry has been submitted. We will get back to you soon!',
      inquiry
    });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ error: 'Server error submitting inquiry.' });
  }
});

// ─── GET /api/contact (for admin — list all inquiries) ───
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.findAll({
      order: [['createdAt', 'DESC']]
    });

    res.json({ contacts });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ error: 'Server error fetching inquiries.' });
  }
});

module.exports = router;
