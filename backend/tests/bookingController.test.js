const { expect } = require('chai');
const sinon = require('sinon');

const CreateBooking = require('../models/createBooking');
const { getBookingById } = require('../controllers/bookingController');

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

    describe('getBookingById', () => {
        it('should return the booking to its owner', async () => {
            const req = { params: { id: 'booking-id' }, user: { _id: customerId } };
            const booking = { _id: 'booking-id', user: customerId, amount: 50 };
            sinon.stub(CreateBooking, 'findById').resolves(booking);

            await getBookingById(req, res);

            expect(res.status.calledWith(200)).to.equal(true);
            expect(res.json.firstCall.args[0]).to.equal(booking);
        });

        it('should return 403 when the booking belongs to another user', async () => {
            const req = { params: { id: 'booking-id' }, user: { _id: 'someone-else' } };
            const booking = { _id: 'booking-id', user: customerId, amount: 50 };
            sinon.stub(CreateBooking, 'findById').resolves(booking);

            await getBookingById(req, res);

            expect(res.status.calledWith(403)).to.equal(true);
        });

        it('should return 403 when the booking has no owner', async () => {
            const req = { params: { id: 'booking-id' }, user: { _id: customerId } };
            sinon.stub(CreateBooking, 'findById').resolves({ _id: 'booking-id', amount: 50 });

            await getBookingById(req, res);

            expect(res.status.calledWith(403)).to.equal(true);
        });

        it('should return 404 when the booking does not exist', async () => {
            const req = { params: { id: 'missing' }, user: { _id: customerId } };
            sinon.stub(CreateBooking, 'findById').resolves(null);

            await getBookingById(req, res);

            expect(res.status.calledWith(404)).to.equal(true);
        });
    });
});
