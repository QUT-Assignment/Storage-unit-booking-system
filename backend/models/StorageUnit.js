
const mongoose = require('mongoose');

const storageUnitSchema = new mongoose.Schema({
    unitId: { type: String, required: true, unique: true, trim: true },
    unitSize: { type: String, required: true },
    location: { type: String, required: true, trim: true },
    storageType: { type: String, required: true, trim: true },
    availability: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model('StorageUnit', storageUnitSchema);
