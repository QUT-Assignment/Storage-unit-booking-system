const { expect } = require('chai');
const StorageUnit = require('../models/StorageUnit');

describe('StorageUnit Model Tests', () => {
    // Baseline: a complete, valid unit. Each test copies it and changes one field.
    const validUnit = {
        unitId: 'WR001',
        unitSize: 'Wardrobe',
        location: 'Castle Hill',
        storageType: 'Personal Storage',
        availability: 'Available',
        price: 50
    };

    it('should accept a unit with all valid values', () => {
        const storageUnitData = new StorageUnit(validUnit);
        const error = storageUnitData.validateSync();

        expect(error).to.equal(undefined);
    });

    describe('unitSize', () => {
        it('should reject an invalid unit size', () => {
            const invalidUnit = { ...validUnit, unitSize: 'Invalid Size' }; // Invalid unit size
            const storageUnitData = new StorageUnit(invalidUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['unitSize'].message).to.equal('`Invalid Size` is not a valid enum value for path `unitSize`.');
        });

        it('should reject a storage unit without a unit size', () => {
            const shouldRejectUnit = { ...validUnit };
            delete shouldRejectUnit.unitSize; // Remove the unitSize field
            const storageUnitData = new StorageUnit(shouldRejectUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['unitSize'].message).to.equal('Path `unitSize` is required.');
        });
    });

    describe('availability', () => {
        it('should reject an invalid availability value', async () => {
            const invalidUnit = { ...validUnit, availability: 'Booked' }; // Invalid availability value
            const storageUnitData = new StorageUnit(invalidUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['availability'].message).to.equal('`Booked` is not a valid enum value for path `availability`.');
        });

        it('should reject a storage unit without an availability value', async () => {
            const shouldRejectUnit = { ...validUnit };
            delete shouldRejectUnit.availability; // Remove the availability field
            const storageUnitData = new StorageUnit(shouldRejectUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['availability'].message).to.equal('Path `availability` is required.');
        });
    });

    describe('location', () => {
        it('should reject an invalid location value', async () => {
            const invalidUnit = { ...validUnit, location: 'Invalid Location' }; // Invalid location value
            const storageUnitData = new StorageUnit(invalidUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['location'].message).to.equal('`Invalid Location` is not a valid enum value for path `location`.');
        });

        it('should reject a storage unit without a location value', async () => {
            const shouldRejectUnit = { ...validUnit };
            delete shouldRejectUnit.location; // Remove the location field
            const storageUnitData = new StorageUnit(shouldRejectUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['location'].message).to.equal('Path `location` is required.');
        });
    });

    describe('storageType', () => {
        it('should reject an invalid storageType value', async () => {
            const invalidUnit = { ...validUnit, storageType: 'Invalid Type' }; // Invalid storageType value
            const storageUnitData = new StorageUnit(invalidUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['storageType'].message).to.equal('`Invalid Type` is not a valid enum value for path `storageType`.');
        });

        it('should reject a storage unit without a storageType value', async () => {
            const shouldRejectUnit = { ...validUnit };
            delete shouldRejectUnit.storageType; // Remove the storageType field
            const storageUnitData = new StorageUnit(shouldRejectUnit);
            const error = storageUnitData.validateSync();

            expect(error.errors['storageType'].message).to.equal('Path `storageType` is required.');
        });
    });
});
