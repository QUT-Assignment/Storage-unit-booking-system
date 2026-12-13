const Booking = require('../models/Booking');
const StorageUnit = require('../models/StorageUnit');

// Create a booking in 'Pending Payment' status for the selected unit.
// The amount comes from the unit's price on the server, never from the client.
const createBooking = async (req, res) => {
    try {
        const { unitId } = req.body;
        if (!unitId) {
            return res.status(400).json({ message: 'Please select a storage unit' });
        }

        const unit = await StorageUnit.findOne({ unitId });
        if (!unit) {
            return res.status(404).json({ message: 'Storage unit not found' });
        }
        if (unit.availability !== 'Available') {
            return res.status(400).json({ message: 'Storage unit is not available' });
        }

        const booking = await Booking.create({
            user: req.user._id,
            storageUnit: unit._id,
            amount: unit.price,
            status: 'Pending Payment',
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one booking (used by the payment screen to show the booking amount).
// Customers can only see their own bookings.
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('storageUnit');
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this booking' });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBooking, getBookingById };
