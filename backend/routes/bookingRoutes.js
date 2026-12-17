const express = require('express');
const { getBookingById } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// Bookings are created through /api/create-booking (booking form).
router.get('/:id', protect, getBookingById);

module.exports = router;
