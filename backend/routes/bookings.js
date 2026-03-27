const express = require('express');
const { Booking, Package, Accommodation } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// ─── POST /api/bookings (Protected) ───
router.post('/', auth, async (req, res) => {
  try {
    const {
      bookingType,
      packageId,
      accommodationId,
      checkIn,
      checkOut,
      guests,
      contactName,
      contactEmail,
      contactPhone,
      specialRequests
    } = req.body;

    // Validation
    if (!bookingType || !checkIn || !checkOut || !contactEmail) {
      return res.status(400).json({
        error: 'bookingType, checkIn, checkOut, and contactEmail are required.'
      });
    }

    if (bookingType === 'package' && !packageId) {
      return res.status(400).json({ error: 'packageId is required for package bookings.' });
    }

    if (bookingType === 'accommodation' && !accommodationId) {
      return res.status(400).json({ error: 'accommodationId is required for accommodation bookings.' });
    }

    // Calculate total price
    let totalPrice = 0;
    if (bookingType === 'package' && packageId) {
      const pkg = await Package.findByPk(packageId);
      if (pkg) totalPrice = pkg.price * (guests || 1);
    } else if (bookingType === 'accommodation' && accommodationId) {
      const accom = await Accommodation.findByPk(accommodationId);
      if (accom) {
        const nights = Math.ceil(
          (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        );
        totalPrice = accom.pricePerNight * Math.max(nights, 1);
      }
    }

    const booking = await Booking.create({
      userId: req.user.id,
      bookingType,
      packageId: packageId || null,
      accommodationId: accommodationId || null,
      checkIn,
      checkOut,
      guests: guests || 1,
      totalPrice,
      contactName,
      contactEmail,
      contactPhone,
      specialRequests
    });

    res.status(201).json({
      message: 'Booking created successfully!',
      booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Server error creating booking.' });
  }
});

// ─── GET /api/bookings (Protected — user's own bookings) ───
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Package, as: 'package', attributes: ['id', 'title', 'category', 'price'] },
        { model: Accommodation, as: 'accommodation', attributes: ['id', 'name', 'location', 'pricePerNight'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Server error fetching bookings.' });
  }
});

// ─── GET /api/bookings/:id (Protected) ───
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [
        { model: Package, as: 'package' },
        { model: Accommodation, as: 'accommodation' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    res.json({ booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Server error fetching booking.' });
  }
});

// ─── PATCH /api/bookings/:id (Protected — cancel only) ───
router.patch('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    if (status && ['cancelled'].includes(status)) {
      booking.status = status;
      await booking.save();
    }

    res.json({ message: 'Booking updated.', booking });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ error: 'Server error updating booking.' });
  }
});

module.exports = router;
