
const mongoose = require('mongoose');

const storageUnitSchema = new mongoose.Schema({
    unitId: { type: String, required: true, unique: true, trim: true },
    location: { type: String, required: true, trim: true },
    size: { type: String, required: true },
    price: { type: String, required: true, min: 0 },
});

module.exports = mongoose.model('StorageUnit', storageUnitSchema);
