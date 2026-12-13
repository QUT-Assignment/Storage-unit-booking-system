const { expect } = require('chai');
const sinon = require('sinon');

const Counter = require('../models/Counter');
const generateUnitId = require('../utils/generateUnitId');

describe('generateUnitId', () => {
    afterEach(() => {
        sinon.restore();
    });

    //Test 1 Formatting the first ID
    it('should format the first ID as SU001', async () => {
        sinon.stub(Counter, 'findOneAndUpdate').resolves({_id: 'storageUnit', seq: 1});

        const unitId = await generateUnitId();

        expect(unitId).to.equal('SU001');
    });


    // Test 2 (seq 42 gives SU042)
    it('should pad a two-digit number as SU042', async () => {
        sinon.stub(Counter, 'findOneAndUpdate').resolves({_id: 'storageUnit', seq: 42});

        const unitId = await generateUnitId();

        expect(unitId).to.equal('SU042');
    });

    // Test 3 Correct Arguments 
    it('should atomically increment the storageUnit counter', async () => {
        sinon.stub(Counter, 'findOneAndUpdate').resolves({_id: 'storageUnit', seq: 1});

        const unitId = await generateUnitId();
        const args = Counter.findOneAndUpdate.firstCall.args;

        expect(args[0]).to.deep.equal({_id: 'storageUnit'});
        expect(args[1]).to.deep.equal({$inc: {seq: 1}});
        expect(args[2]).to.deep.equal({new: true, upsert: true});
    });    

});