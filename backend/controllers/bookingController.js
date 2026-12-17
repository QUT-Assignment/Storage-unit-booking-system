const CreateBooking = require('../models/createBooking');

// Get one booking (used by the payment screen to show the booking amount).
// Customers can only see their own bookings.
const getBookingById = async (req, res) => {
    try {
        const booking = await CreateBooking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        if (!booking.user || booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this booking' });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getBookingById };
