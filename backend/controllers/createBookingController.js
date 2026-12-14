const createBooking = require('../models/createBooking');


// Get all storage units
const getBookings = async (req, res) => {
    try {
        const bookings = await createBooking.find();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add a storage unit
const addBooking = async (req, res) => {
    try {
        const booking = await createBooking.create({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    address: req.body.address,
    email: req.body.email,
    mobileNumber: req.body.mobileNumber,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    unitId: req.body.unitId,
    amount: req.body.amount,
    user: req.body.user,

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