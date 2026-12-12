const { expect } = require('chai');
const StorageUnit = require('../models/StorageUnit');

describe('StorageUnit Model Tests', () => {
    // Test 1: Create a storage unit with valid data
    const validUnit = {
        unitId: 'WR001',
        unitSize: 'Wardrobe',
        location: 'Castle Hill',
        storageType: 'Personal Storage',
        availability: 'Available',
        price: 50
    };

      // A configured availability value is accepted
    it('should accept a valid availability value', async () => {
        const storageUnitData = new StorageUnit(validUnit);
        const error = storageUnitData.validateSync();

        expect(error).to.equal(undefined);
    });

    // Test 2 invalid value is rejected Use availability: 'Booked'.
    it('should reject an invalid availability value', async () => {
    const invalidUnit = { ...validUnit, availability: 'Booked' }; // Invalid availability value

    const storageUnitData = new StorageUnit(invalidUnit);
    const error = storageUnitData.validateSync();

    expect(error.errors['availability'].message).to.equal('`Booked` is not a valid enum value for path `availability`.');

 }); 

 //Test 3: Create a storage without an availability value'
    it('should reject a storage unit without an availability value', async () => {
        const shouldRejectUnit = { ...validUnit };
        delete shouldRejectUnit.availability; // Remove the availability field
        const storageUnitData = new StorageUnit(shouldRejectUnit);
        const error = storageUnitData.validateSync();

        expect(error.errors['availability'].message).to.equal('Path `availability` is required.');
    });
}); 
