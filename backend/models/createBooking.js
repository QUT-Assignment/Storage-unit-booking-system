
const mongoose = require('mongoose');

const createBookingSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    unitId: { type: String,  trim: true },  
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: { type: Number, min: 0 },
    status: { type: String, enum: ['Pending Payment', 'Confirmed'], default: 'Pending Payment' },
});


module.exports = mongoose.model('CreateBooking', createBookingSchema);
