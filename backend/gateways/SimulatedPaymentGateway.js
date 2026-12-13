const crypto = require('crypto');
const PaymentGateway = require('./PaymentGateway');

// Simulated bank (README: "Simulated payment processing").
// Approves any card except the decline test card, and issues a transaction ID either way.
class SimulatedPaymentGateway extends PaymentGateway {
    static DECLINED_TEST_CARD = '4000000000000002';

    async processPayment({ cardNumber, amount }) {
        const transactionId = `TXN-${crypto.randomUUID()}`;
        const normalisedNumber = String(cardNumber).replace(/\s/g, '');

        if (normalisedNumber === SimulatedPaymentGateway.DECLINED_TEST_CARD) {
            return { approved: false, transactionId, reason: 'Card declined by issuer' };
        }

        return { approved: true, transactionId, amount };
    }
}

module.exports = SimulatedPaymentGateway;
