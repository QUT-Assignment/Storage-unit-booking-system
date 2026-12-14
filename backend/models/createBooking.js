
const mongoose = require('mongoose');

const createBookingSchema = new mongoose.Schema({
    firstName: { type: String,  trim: true },
    lastName: { type: String,  trim: true },
    address: { type: String, trim: true },
    email: { type: String,  trim: true },
    mobileNumber: { type: String,  trim: true },
    startDate: { type: Date},
    endDate: { type: Date},
    unitId: { type: String,  trim: true },  
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: { type: Number, min: 0 },
    status: { type: String, enum: ['Pending Payment', 'Confirmed'], default: 'Pending Payment' },
});


module.exports = mongoose.model('CreateBooking', createBookingSchema);
