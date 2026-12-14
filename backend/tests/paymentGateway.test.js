const { expect } = require('chai');

const PaymentGateway = require('../gateways/PaymentGateway');
const SimulatedPaymentGateway = require('../gateways/SimulatedPaymentGateway');

describe('Payment Gateways (R2.2)', () => {

    describe('PaymentGateway (abstract base class)', () => {
        it('should not be instantiated directly', () => {
            expect(() => new PaymentGateway()).to.throw(TypeError);
        });

        it('should require subclasses to implement processPayment', async () => {
            class IncompleteGateway extends PaymentGateway {}
            let error;
            try {
                await new IncompleteGateway().processPayment({ cardNumber: '4242424242424242', amount: 50 });
            } catch (e) {
                error = e;
            }
            expect(error).to.be.an('error');
            expect(error.message).to.equal('processPayment() must be implemented by a subclass');
        });
    });

    describe('SimulatedPaymentGateway', () => {
        const gateway = new SimulatedPaymentGateway();

        it('should be a PaymentGateway (inheritance)', () => {
            expect(gateway).to.be.instanceOf(PaymentGateway);
        });

        it('should approve a normal card and issue a transaction ID', async () => {
            const result = await gateway.processPayment({ cardNumber: '4242424242424242', amount: 50 });
            expect(result.approved).to.equal(true);
            expect(result.transactionId).to.match(/^TXN-/);
        });

        it('should decline the decline test card with a reason', async () => {
            const result = await gateway.processPayment({ cardNumber: SimulatedPaymentGateway.DECLINED_TEST_CARD, amount: 50 });
            expect(result.approved).to.equal(false);
            expect(result.reason).to.equal('Card declined by issuer');
            expect(result.transactionId).to.match(/^TXN-/);
        });

        it('should recognise the decline test card even with spaces', async () => {
            const result = await gateway.processPayment({ cardNumber: '4000 0000 0000 0002', amount: 50 });
            expect(result.approved).to.equal(false);
        });

        it('should issue a different transaction ID for each payment', async () => {
            const first = await gateway.processPayment({ cardNumber: '4242424242424242', amount: 50 });
            const second = await gateway.processPayment({ cardNumber: '4242424242424242', amount: 50 });
            expect(first.transactionId).to.not.equal(second.transactionId);
        });
    });
});
