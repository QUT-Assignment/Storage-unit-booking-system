// A payment failure the customer should be told about (missing details, invalid card, declined, ...).
// statusCode is the HTTP status the controller sends; details holds extra fields for the response.
class PaymentError extends Error {
    constructor(message, statusCode, details = {}) {
        super(message);
        this.name = 'PaymentError';
        this.statusCode = statusCode;
        this.details = details;
    }
}

module.exports = PaymentError;
