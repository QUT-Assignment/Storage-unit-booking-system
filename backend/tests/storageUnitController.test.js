const chai = require('chai');
const sinon = require('sinon');

const expect = chai.expect;

const StorageUnit = require('../models/StorageUnit');
const {
  getStorageUnits,
} = require('../controllers/storageUnitController');

describe('Storage Unit Controller Tests', () => {

  afterEach(() => {
    sinon.restore();
  });
// Test 1: Verify all storage units are returned successfully
  it('should return all storage units', async () => {

    const req = {};

    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    const units = [
      {
        unitId: 'SU001',
        location: 'Sydney'
      }
    ];

    sinon.stub(StorageUnit, 'find')
      .resolves(units);

    await getStorageUnits(req, res);

    expect(res.status.calledWith(200))
      .to.equal(true);

    expect(res.json.calledOnce)
      .to.equal(true);

  });
  //Test 2: Verify database errors are handled correctly
it('should return 500 when database fails', async () => {

  const req = {};

  const res = {
    status: sinon.stub().returnsThis(),
    json: sinon.spy()
  };

  sinon.stub(StorageUnit, 'find')
    .rejects(new Error('Database error'));

  await getStorageUnits(req, res);

   expect(
    res.status.calledWith(500)
  ).to.equal(true);

});

});