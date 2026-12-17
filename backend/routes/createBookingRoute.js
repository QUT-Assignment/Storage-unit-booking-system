
const express = require('express');
const { getBookings, addBooking } = require('../controllers/createBookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(protect, getBookings).post(protect, addBooking);
//router.route('/:id').put(protect, updateBooking).delete(protect, deleteBooking);

module.exports = router;
