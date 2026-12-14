
const express = require('express');
const { getStorageUnits, addStorageUnit, updateStorageUnit, deleteStorageUnit } = require('../controllers/storageUnitController');
const { protect, administrator } = require('../middleware/authMiddleware');
 
const router = express.Router();

router.route('/').get(protect, getStorageUnits).post(protect, administrator, addStorageUnit);
router.route('/:id').put(protect, administrator, updateStorageUnit).delete(protect, administrator, deleteStorageUnit);

module.exports = router;
