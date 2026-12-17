const chai = require('chai');
const sinon = require('sinon');

const expect = chai.expect;

const CreateBooking = require('../models/createBooking');
const {
  getBookings,addBooking
} = require('../controllers/createBookingController');

describe('create Booking Controller Tests', () => {

  afterEach(() => {    sinon.restore();
  });
// Test 1: Verify all Bookings are returned successfully
  it('should return all bookings', async () => {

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

    sinon.stub(CreateBooking, 'find')
      .resolves(units);

    await getBookings(req, res);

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

  sinon.stub(CreateBooking, 'find')
    .rejects(new Error('Database error'));

  await getBookings(req, res);

   expect(
    res.status.calledWith(500)
  ).to.equal(true);

});

});
describe('addBooking (booking -> payment integration)', () => {
  const StorageUnit = require('../models/StorageUnit');
  const customerId = '507f1f77bcf86cd799439011';
  const details = {
    firstName: 'Test', lastName: 'Customer', address: '1 Test St', email: 'test@example.com',
    mobileNumber: '0400000000', startDate: '2027-01-01', endDate: '2027-02-01',
  };
  let res;

  beforeEach(() => {
    res = { status: sinon.stub().returnsThis(), json: sinon.stub().returnsThis() };
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should create a Pending Payment booking for the logged-in user at the unit price', async () => {
    // amount and user sent by the client must be ignored
    const req = { body: { ...details, unitId: 'SU001', amount: 1, user: 'someone-else' }, user: { _id: customerId } };
    sinon.stub(StorageUnit, 'findOne').resolves({ unitId: 'SU001', availability: 'Available', price: 50 });
    sinon.stub(CreateBooking, 'create').resolves({ _id: 'booking-id', amount: 50, status: 'Pending Payment' });

    await addBooking(req, res);

    const saved = CreateBooking.create.firstCall.args[0];
    expect(saved.user).to.equal(customerId);
    expect(saved.amount).to.equal(50);
    expect(saved.unitId).to.equal('SU001');
    expect(saved.status).to.equal('Pending Payment');
    expect(res.status.calledWith(201)).to.equal(true);
  });

  it('should return 400 when no unit is selected', async () => {
    const req = { body: { ...details }, user: { _id: customerId } };

    await addBooking(req, res);

    expect(res.status.calledWith(400)).to.equal(true);
  });

  it('should return 404 when the unit does not exist', async () => {
    const req = { body: { ...details, unitId: 'SU999' }, user: { _id: customerId } };
    sinon.stub(StorageUnit, 'findOne').resolves(null);

    await addBooking(req, res);

    expect(res.status.calledWith(404)).to.equal(true);
  });

  it('should return 400 when the unit is not available', async () => {
    const req = { body: { ...details, unitId: 'SU004' }, user: { _id: customerId } };
    sinon.stub(StorageUnit, 'findOne').resolves({ unitId: 'SU004', availability: 'Not Available', price: 80 });
    const create = sinon.stub(CreateBooking, 'create');

    await addBooking(req, res);

    expect(res.status.calledWith(400)).to.equal(true);
    expect(create.called).to.equal(false);
  });
});
