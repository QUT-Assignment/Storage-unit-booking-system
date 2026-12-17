const Booking = require('../models/createBooking');
const Payment = require('../models/Payment');
const CardValidator = require('../services/CardValidator');
const PaymentService = require('../services/PaymentService');
const PaymentError = require('../services/PaymentError');
const SimulatedPaymentGateway = require('../gateways/SimulatedPaymentGateway');

// Wire up the service with its dependencies (to use a real provider, swap the gateway here).
const paymentService = new PaymentService({
    validator: new CardValidator(),
    gateway: new SimulatedPaymentGateway(),
    bookingModel: Booking,
    paymentModel: Payment,
});

// Thin controller: translate HTTP <-> PaymentService.
const processPayment = async (req, res) => {
    try {
        const { payment, transactionId } = await paymentService.processPayment(req.user, req.body);
        res.status(201).json({ message: 'Payment successful', transactionId, payment });
    } catch (error) {
        if (error instanceof PaymentError) {
            return res.status(error.statusCode).json({ message: error.message, ...error.details });
        }
        res.status(500).json({ message: error.message });
    }
};

module.exports = { processPayment, paymentService };
