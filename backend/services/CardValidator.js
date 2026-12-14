// Validates card details before a payment is processed (payment story R2.1).
// Single Responsibility: this class only validates; it never talks to the database or the gateway.
//
// YOUR PART: replace each "TODO" body. tests/cardValidator.test.js describes exactly what each method must do.
class CardValidator {

    // Card number: digits only (spaces allowed and ignored), 13 to 19 digits, and passes the Luhn check.
    isValidCardNumber(cardNumber) {
        const digits = cardNumber.replace(/\s/g,'');
        if (!/^\d{13,19}$/.test(digits)) {
            return false;
        }

        let sum = 0;
        let double = false; 

        for (let i = digits.length - 1; i >=0; i--) {
            let digit = Number(digits[i]);

            if (double) {
                digit = digit * 2;
                if (digit > 9) {
                    digit = digit - 9; 
                }
            }
            sum = sum + digit;
            double = !double;
        }
        return sum % 10 === 0; 
        
    }

    // Expiry date: format MM/YY, month 01 to 12, and not before the current month.
    // `now` is a parameter so tests can control "today".
    isValidExpiry(expiryDate, now = new Date()) {
        const match = /^(\d{2})\/(\d{2})$/.exec(expiryDate);
        if(match === null)
            return false;

        const month = Number(match[1]);
        const year = Number(match[2]) + 2000;

        if (month < 1 || month > 12) {
            return false;
        }

        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        return year > currentYear || (year === currentYear && month >= currentMonth);

    }

    // CVV: exactly 3 or 4 digits.
    isValidCvv(cvv) {
        return /^\d{3,4}$/.test(cvv);
    }

    // Runs all three checks. Returns { valid: true/false, errors: [list of messages] }.
    validate({ cardNumber, expiryDate, cvv }, now = new Date()) {
        const errors = [];

        if (!this.isValidCardNumber(cardNumber)) {
            errors.push('Invalid card number');
        }

        if (!this.isValidExpiry(expiryDate, now )) {
            errors.push('Card has expired or expiry date is invalid');
        }

        if (!this.isValidCvv(cvv)) {
            errors.push('Invalid CVV')
        }

        return { valid: errors.length === 0, errors };
    }
}

module.exports = CardValidator;
