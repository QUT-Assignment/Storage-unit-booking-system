const mongoose = require('mongoose');

// Minimal booking model so payments have a booking to attach to (payment story AS1, AS4, AC6).
// Stand-in for the booking stories (SUBS-15/18/23); extend or replace when those are built.
const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    storageUnit: { type: mongoose.Schema.Types.ObjectId, ref: 'StorageUnit', required: true },
    amount: { type: Number, required: true, min: 0 },
    status: { type: String, required: true, enum: ['Pending Payment', 'Confirmed'], default: 'Pending Payment' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
