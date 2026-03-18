const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretcode');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// Create a booking
router.post('/create', auth, async (req, res) => {
  try {
    const { busId, seatNumbers, totalPrice } = req.body;
    const newBooking = new Booking({
      user: req.user.id,
      bus: busId,
      seatNumbers,
      totalPrice
    });

    const booking = await newBooking.save();
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get booking history for logged-in user
router.get('/history', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('bus', ['busNumber', 'source', 'destination', 'departureTime']);
    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
