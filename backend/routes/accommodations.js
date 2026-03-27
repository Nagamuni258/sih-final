const express = require('express');
const { Accommodation } = require('../models');

const router = express.Router();

// ─── GET /api/accommodations ───
router.get('/', async (req, res) => {
  try {
    const { type, location } = req.query;

    const where = { isActive: true };
    if (type) where.type = type;
    if (location) where.location = location;

    const accommodations = await Accommodation.findAll({
      where,
      order: [['pricePerNight', 'ASC']]
    });

    res.json({ accommodations });
  } catch (error) {
    console.error('Get accommodations error:', error);
    res.status(500).json({ error: 'Server error fetching accommodations.' });
  }
});

// ─── GET /api/accommodations/:id ───
router.get('/:id', async (req, res) => {
  try {
    const accommodation = await Accommodation.findByPk(req.params.id);

    if (!accommodation) {
      return res.status(404).json({ error: 'Accommodation not found.' });
    }

    res.json({ accommodation });
  } catch (error) {
    console.error('Get accommodation error:', error);
    res.status(500).json({ error: 'Server error fetching accommodation.' });
  }
});

module.exports = router;
