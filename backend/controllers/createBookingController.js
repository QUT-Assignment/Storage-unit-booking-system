const createBooking = require('../models/createBooking');
const StorageUnit = require('../models/StorageUnit');

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await createBooking.find();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add a booking in 'Pending Payment' status for the selected unit.
// The user comes from the login token and the amount from the unit's price on the server,
// never from the client, so a customer can't book for someone else or change the price.
const addBooking = async (req, res) => {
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

        const booking = await createBooking.create({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            address: req.body.address,
            email: req.body.email,
            mobileNumber: req.body.mobileNumber,
            startDate: req.body.startDate,
            endDate: req.body.endDate,
            unitId: unit.unitId,
            amount: unit.price,
            user: req.user._id,
            status: 'Pending Payment',
        });
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getBookings,
    addBooking
};
