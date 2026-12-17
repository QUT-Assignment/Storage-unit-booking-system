const mongoose = require('mongoose');

// One document per payment attempt (successful or failed).
// Security: never store the full card number or the CVV (PCI-DSS). Only the last 4 digits are kept.
const paymentSchema = new mongoose.Schema({
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'CreateBooking', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true, min: 0 },
    cardHolderName: { type: String, required: true, trim: true },
    cardLast4: { type: String, required: true, match: /^\d{4}$/ },
    status: { type: String, required: true, enum: ['Success', 'Failed'] },
    transactionId: { type: String, required: true, unique: true },
    failureReason: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
