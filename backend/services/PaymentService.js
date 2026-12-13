const PaymentError = require('./PaymentError');

// Business logic for paying for a booking (payment story R1.2, R2.1, R2.2, R2.3, AC6).
//
// Dependency Injection: the validator, gateway and models are passed in through the constructor,
// so this class depends on abstractions (any PaymentGateway subclass) and tests can pass in fakes.
// The controller only handles HTTP; this class holds the payment rules (separation of concerns).
class PaymentService {
    constructor({ validator, gateway, bookingModel, paymentModel }) {
        this.validator = validator;
        this.gateway = gateway;
        this.bookingModel = bookingModel;
        this.paymentModel = paymentModel;
    }

    // `user` is the logged-in customer (req.user). `details` is the submitted form (req.body).
    // On success, return { payment, transactionId }.
    // On any failure, throw new PaymentError(message, statusCode, details).
    //
    // YOUR PART: implement the steps below in order. tests/paymentService.test.js is the spec.
    async processPayment(user, details) {
        const { bookingId, cardNumber, cardHolderName, expiryDate, cvv } = details;

        //(R1.2): if any of bookingId, cardNumber, cardHolderName, expiryDate, cvv is missing,
        if (!bookingId || !cardNumber || !cardHolderName || !expiryDate || !cvv) 
           {throw new PaymentError('Please enter card details', 400);}

        // Find the booking with this.bookingModel.findById(bookingId)
        const booking = await this.bookingModel.findById(bookingId);

        if (!booking) 
        {throw new PaymentError('Booking not found', 404);}

        if (booking.user.toString() !== user._id.toString())
        {throw new PaymentError('Not authorized to pay for this booking', 403)}

        if (booking.status !== 'Pending Payment')
        {throw new PaymentError('Booking is not awaiting payment', 400)}

        // (R2.1): this.validator.validate({ cardNumber, expiryDate, cvv })
        const result = this.validator.validate({ cardNumber, expiryDate, cvv });
        if (!result.valid)
        {throw new PaymentError('Invalid card details', 400, { errors: result.errors })}
        

        // (R2.2): remove spaces from cardNumber, then submit the transaction
        const normalisedNumber = cardNumber.replace(/\s/g, '');
        const gatewayResult = await this.gateway.processPayment({ cardNumber: normalisedNumber, amount: booking.amount });
 

        // (AC6): record the attempt with this.paymentModel.create({...}), linked to the booking:
        const payment = await this.paymentModel.create({ 
            booking: booking._id,
            user: user._id,
            amount: booking.amount,
            cardHolderName,
            cardLast4: normalisedNumber.slice(-4),
            transactionId: gatewayResult.transactionId, 
            status: gatewayResult.approved ? 'Success' : 'Failed',
            failureReason: gatewayResult.reason, 
        });

        if (gatewayResult.approved) {
            booking.status = 'Confirmed';
            await booking.save();
            return { payment, transactionId: gatewayResult.transactionId };
        }

        throw new PaymentError('Payment declined', 402, {
            reason: gatewayResult.reason,
            transactionId: gatewayResult.transactionId,
        });
    }
}

module.exports = PaymentService;
