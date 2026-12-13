// Abstract base class for payment gateways (Strategy pattern).
// PaymentService depends on this abstraction, not on a specific gateway, so a real provider
// (e.g. a StripePaymentGateway) can be swapped in without changing PaymentService (Open/Closed principle).
class PaymentGateway {
    constructor() {
        if (new.target === PaymentGateway) {
            throw new TypeError('PaymentGateway is abstract and cannot be instantiated directly');
        }
    }

    // Submit a payment transaction.
    // Must resolve to { approved: boolean, transactionId: string, reason?: string }.
    // eslint-disable-next-line no-unused-vars
    async processPayment({ cardNumber, amount }) {
        throw new Error('processPayment() must be implemented by a subclass');
    }
}

module.exports = PaymentGateway;
