const { expect } = require('chai');
const sinon = require('sinon');

const Booking = require('../models/Booking');
const StorageUnit = require('../models/StorageUnit');
const { createBooking, getBookingById } = require('../controllers/bookingController');

describe('Booking Controller Tests', () => {
    const customerId = '507f1f77bcf86cd799439011';
    let res;

    beforeEach(() => {
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis(),
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    describe('createBooking', () => {
        it('should create a Pending Payment booking using the unit price', async () => {
            const req = { body: { unitId: 'SU001' }, user: { _id: customerId } };
            const unit = { _id: 'unit-object-id', unitId: 'SU001', availability: 'Available', price: 50 };
            sinon.stub(StorageUnit, 'findOne').resolves(unit);
            sinon.stub(Booking, 'create').resolves({ _id: 'booking-id', amount: 50, status: 'Pending Payment' });

            await createBooking(req, res);

            expect(Booking.create.firstCall.args[0]).to.deep.equal({
                user: customerId,
                storageUnit: 'unit-object-id',
                amount: 50,
                status: 'Pending Payment',
            });
            expect(res.status.calledWith(201)).to.equal(true);
        });

        it('should return 400 when no unit is selected', async () => {
            const req = { body: {}, user: { _id: customerId } };

            await createBooking(req, res);

            expect(res.status.calledWith(400)).to.equal(true);
        });

        it('should return 404 when the unit does not exist', async () => {
            const req = { body: { unitId: 'SU999' }, user: { _id: customerId } };
            sinon.stub(StorageUnit, 'findOne').resolves(null);

            await createBooking(req, res);

            expect(res.status.calledWith(404)).to.equal(true);
        });

        it('should return 400 when the unit is not available', async () => {
            const req = { body: { unitId: 'SU001' }, user: { _id: customerId } };
            sinon.stub(StorageUnit, 'findOne').resolves({ unitId: 'SU001', availability: 'Not Available', price: 50 });
            const create = sinon.stub(Booking, 'create');

            await createBooking(req, res);

            expect(res.status.calledWith(400)).to.equal(true);
            expect(create.called).to.equal(false);
        });
    });

    describe('getBookingById', () => {
        it('should return the booking to its owner', async () => {
            const req = { params: { id: 'booking-id' }, user: { _id: customerId } };
            const booking = { _id: 'booking-id', user: customerId, amount: 50 };
            sinon.stub(Booking, 'findById').returns({ populate: sinon.stub().resolves(booking) });

            await getBookingById(req, res);

            expect(res.status.calledWith(200)).to.equal(true);
            expect(res.json.firstCall.args[0]).to.equal(booking);
        });

        it('should return 403 when the booking belongs to another user', async () => {
            const req = { params: { id: 'booking-id' }, user: { _id: 'someone-else' } };
            const booking = { _id: 'booking-id', user: customerId, amount: 50 };
            sinon.stub(Booking, 'findById').returns({ populate: sinon.stub().resolves(booking) });

            await getBookingById(req, res);

            expect(res.status.calledWith(403)).to.equal(true);
        });

        it('should return 404 when the booking does not exist', async () => {
            const req = { params: { id: 'missing' }, user: { _id: customerId } };
            sinon.stub(Booking, 'findById').returns({ populate: sinon.stub().resolves(null) });

            await getBookingById(req, res);

            expect(res.status.calledWith(404)).to.equal(true);
        });
    });
});
