
const express = require('express');
const { getStorageUnits, addStorageUnit, updateStorageUnit, deleteStorageUnit } = require('../controllers/storageUnitController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(protect, getStorageUnits).post(protect, addStorageUnit);
router.route('/:id').put(protect, updateStorageUnit).delete(protect, deleteStorageUnit);

module.exports = router;
