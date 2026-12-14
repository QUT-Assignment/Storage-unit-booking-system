
const mongoose = require('mongoose');

const storageUnitSchema = new mongoose.Schema({
    unitId: { type: String, required: true, unique: true, trim: true },
    unitSize: { type: String, required: true, enum: ['Small', 'Medium', 'Large'] },
    location: { type: String, required: true, trim: true, enum: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'] },
    storageType: { type: String, required: true, trim: true, enum: ['Standard', 'Climate Controlled'] },
    availability: { type: String, required: true, enum: ['Available', 'Not Available'] },
    price: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model('StorageUnit', storageUnitSchema);
