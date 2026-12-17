const StorageUnit = require('../models/StorageUnit');
const generateUnitId = require('../utils/generateUnitId');

// Get all storage units
const getStorageUnits = async (req, res) => {
    try {
        const storageUnits = await StorageUnit.find();
        res.status(200).json(storageUnits);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add a storage unit
const addStorageUnit = async (req, res) => {
    try {
    const unitId = await generateUnitId();
    const storageUnit = await StorageUnit.create({
    unitId: unitId,
    unitSize: req.body.unitSize,
    location: req.body.location,
    storageType: req.body.storageType,
    availability: req.body.availability,
    price: req.body.price
});

        res.status(201).json(storageUnit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a storage unit
const updateStorageUnit = async (req, res) => {
    try {
        const storageUnit = await StorageUnit.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!storageUnit) {
            return res.status(404).json({ message: 'Storage unit not found' });
        }

        res.status(200).json(storageUnit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a storage unit
const deleteStorageUnit = async (req, res) => {
    try {
        const storageUnit = await StorageUnit.findByIdAndDelete(req.params.id);

        if (!storageUnit) {
            return res.status(404).json({ message: 'Storage unit not found' });
        }

        res.status(200).json({ message: 'Storage unit deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStorageUnits,
    addStorageUnit,
    updateStorageUnit,
    deleteStorageUnit
};