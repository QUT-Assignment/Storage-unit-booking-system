
const express = require('express');
const { registerUser, loginUser, updateUserProfile, getProfile } = require('../controllers/authController');
const {getBookings, addBooking } = require('../controllers/createBookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/createbooking', protect, getBookings);
router.post('/createbooking', protect, addBooking);

module.exports = router;
