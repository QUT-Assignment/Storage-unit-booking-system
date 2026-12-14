const { expect } = require('chai');
const sinon = require('sinon');

const PaymentService = require('../services/PaymentService');
const PaymentError = require('../services/PaymentError');

// Because PaymentService receives its dependencies through the constructor (Dependency Injection),
// these tests pass in simple fakes instead of the real validator, gateway and database models.
describe('PaymentService', () => {
    const customer = { _id: 'customer-1' };
    let booking, validator, gateway, bookingModel, paymentModel, service, details;

    beforeEach(() => {
        booking = {
            _id: 'booking-1',
            user: 'customer-1',
            amount: 50,
            status: 'Pending Payment',
            save: sinon.stub().resolves(),
        };
        validator = { validate: sinon.stub().returns({ valid: true, errors: [] }) };
        gateway = { processPayment: sinon.stub().resolves({ approved: true, transactionId: 'TXN-123' }) };
        bookingModel = { findById: sinon.stub().resolves(booking) };
        paymentModel = { create: sinon.stub().callsFake(async (doc) => ({ _id: 'payment-1', ...doc })) };
        service = new PaymentService({ validator, gateway, bookingModel, paymentModel });

        details = {
            bookingId: 'booking-1',
            cardNumber: '4242 4242 4242 4242',
            cardHolderName: 'Test Customer',
            expiryDate: '05/28',
            cvv: '123',
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    // Runs the payment and returns the PaymentError it throws (fails the test if it doesn't throw one).
    const getPaymentError = async (user, paymentDetails) => {
        let error;
        try {
            await service.processPayment(user, paymentDetails);
        } catch (e) {
            error = e;
        }
        expect(error, 'expected processPayment to throw a PaymentError').to.be.instanceOf(PaymentError);
        return error;
    };

    describe('mandatory card details (R1.2)', () => {
        ['bookingId', 'cardNumber', 'cardHolderName', 'expiryDate', 'cvv'].forEach((field) => {
            it(`should reject a payment with no ${field}`, async () => {
                delete details[field];

                const error = await getPaymentError(customer, details);

                expect(error.statusCode).to.equal(400);
                expect(error.message).to.equal('Please enter card details');
                expect(gateway.processPayment.called).to.equal(false);
            });
        });
    });

    describe('booking checks', () => {
        it('should return 404 when the booking does not exist', async () => {
            bookingModel.findById.resolves(null);

            const error = await getPaymentError(customer, details);

            expect(error.statusCode).to.equal(404);
            expect(error.message).to.equal('Booking not found');
        });

        it("should return 403 when paying for another customer's booking", async () => {
            const error = await getPaymentError({ _id: 'someone-else' }, details);

            expect(error.statusCode).to.equal(403);
            expect(error.message).to.equal('Not authorized to pay for this booking');
        });

        it('should reject a booking that is not awaiting payment (no double payment)', async () => {
            booking.status = 'Confirmed';

            const error = await getPaymentError(customer, details);

            expect(error.statusCode).to.equal(400);
            expect(error.message).to.equal('Booking is not awaiting payment');
            expect(gateway.processPayment.called).to.equal(false);
        });
    });

    describe('card validation (R2.1)', () => {
        it('should validate the card before contacting the gateway', async () => {
            validator.validate.returns({ valid: false, errors: ['Invalid CVV'] });

            const error = await getPaymentError(customer, details);

            expect(error.statusCode).to.equal(400);
            expect(error.message).to.equal('Invalid card details');
            expect(error.details).to.deep.equal({ errors: ['Invalid CVV'] });
            expect(gateway.processPayment.called).to.equal(false);
        });
    });

    describe('successful payment (R2.2, R2.3, AC6)', () => {
        it('should charge the booking amount, not an amount sent by the client', async () => {
            details.amount = 1;

            await service.processPayment(customer, details);

            expect(gateway.processPayment.firstCall.args[0]).to.deep.equal({
                cardNumber: '4242424242424242',
                amount: 50,
            });
        });

        it('should record the payment linked to the booking (AC6)', async () => {
            await service.processPayment(customer, details);

            const saved = paymentModel.create.firstCall.args[0];
            expect(saved.booking).to.equal('booking-1');
            expect(saved.user).to.equal('customer-1');
            expect(saved.amount).to.equal(50);
            expect(saved.status).to.equal('Success');
            expect(saved.transactionId).to.equal('TXN-123');
        });

        it('should store only the last 4 card digits, never the full number or CVV (security)', async () => {
            await service.processPayment(customer, details);

            const saved = paymentModel.create.firstCall.args[0];
            expect(saved.cardLast4).to.equal('4242');
            expect(saved).to.not.have.any.keys('cardNumber', 'cvv', 'expiryDate');
        });

        it('should confirm the booking and return the transaction ID', async () => {
            const result = await service.processPayment(customer, details);

            expect(booking.status).to.equal('Confirmed');
            expect(booking.save.calledOnce).to.equal(true);
            expect(result.transactionId).to.equal('TXN-123');
            expect(result.payment._id).to.equal('payment-1');
        });
    });

    describe('declined payment (R2.3)', () => {
        beforeEach(() => {
            gateway.processPayment.resolves({ approved: false, transactionId: 'TXN-456', reason: 'Card declined by issuer' });
        });

        it('should record the failed attempt with its reason', async () => {
            await getPaymentError(customer, details);

            const saved = paymentModel.create.firstCall.args[0];
            expect(saved.status).to.equal('Failed');
            expect(saved.failureReason).to.equal('Card declined by issuer');
        });

        it('should return 402 and leave the booking awaiting payment', async () => {
            const error = await getPaymentError(customer, details);

            expect(error.statusCode).to.equal(402);
            expect(error.message).to.equal('Payment declined');
            expect(error.details).to.deep.equal({ reason: 'Card declined by issuer', transactionId: 'TXN-456' });
            expect(booking.status).to.equal('Pending Payment');
            expect(booking.save.called).to.equal(false);
        });
    });
});
