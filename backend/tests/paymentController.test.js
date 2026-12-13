const { expect } = require('chai');
const sinon = require('sinon');

const PaymentService = require('../services/PaymentService');
const PaymentError = require('../services/PaymentError');
const { processPayment } = require('../controllers/paymentController');

// The controller only translates between HTTP and PaymentService, so PaymentService is stubbed here.
describe('Payment Controller Tests', () => {
    let req, res;

    beforeEach(() => {
        req = { user: { _id: 'customer-1' }, body: { bookingId: 'booking-1' } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis(),
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should respond 201 with the transaction ID on success', async () => {
        sinon.stub(PaymentService.prototype, 'processPayment')
            .resolves({ payment: { _id: 'payment-1' }, transactionId: 'TXN-123' });

        await processPayment(req, res);

        expect(PaymentService.prototype.processPayment.calledWith(req.user, req.body)).to.equal(true);
        expect(res.status.calledWith(201)).to.equal(true);
        expect(res.json.firstCall.args[0]).to.deep.equal({
            message: 'Payment successful',
            transactionId: 'TXN-123',
            payment: { _id: 'payment-1' },
        });
    });

    it("should use a PaymentError's status code, message and details", async () => {
        sinon.stub(PaymentService.prototype, 'processPayment')
            .rejects(new PaymentError('Invalid card details', 400, { errors: ['Invalid CVV'] }));

        await processPayment(req, res);

        expect(res.status.calledWith(400)).to.equal(true);
        expect(res.json.firstCall.args[0]).to.deep.equal({
            message: 'Invalid card details',
            errors: ['Invalid CVV'],
        });
    });

    it('should respond 500 for unexpected errors', async () => {
        sinon.stub(PaymentService.prototype, 'processPayment').rejects(new Error('Database down'));

        await processPayment(req, res);

        expect(res.status.calledWith(500)).to.equal(true);
    });
});
