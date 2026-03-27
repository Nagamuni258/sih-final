const express = require('express');
const { Package } = require('../models');

const router = express.Router();

// ─── GET /api/packages ───
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    const where = { isActive: true };
    if (category) {
      where.category = category;
    }

    const packages = await Package.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });

    res.json({ packages });
  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({ error: 'Server error fetching packages.' });
  }
});

// ─── GET /api/packages/:id ───
router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findByPk(req.params.id);

    if (!pkg) {
      return res.status(404).json({ error: 'Package not found.' });
    }

    res.json({ package: pkg });
  } catch (error) {
    console.error('Get package error:', error);
    res.status(500).json({ error: 'Server error fetching package.' });
  }
});

module.exports = router;
