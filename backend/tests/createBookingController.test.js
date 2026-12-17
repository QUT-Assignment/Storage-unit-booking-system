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