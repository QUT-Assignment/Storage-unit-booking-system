const { expect } = require('chai');
const CardValidator = require('../services/CardValidator');

const validator = new CardValidator();

// Fixed "today" so expiry tests don't change result over time: 13 December 2026
const NOW = new Date(2026, 11, 13);

describe('CardValidator (R2.1)', () => {

    describe('isValidCardNumber', () => {
        it('should accept a valid Visa test card', () => {
            expect(validator.isValidCardNumber('4242424242424242')).to.equal(true);
        });

        it('should accept a valid Mastercard test card', () => {
            expect(validator.isValidCardNumber('5555555555554444')).to.equal(true);
        });

        it('should accept a card number with spaces', () => {
            expect(validator.isValidCardNumber('4242 4242 4242 4242')).to.equal(true);
        });

        it('should reject a number that fails the Luhn check', () => {
            expect(validator.isValidCardNumber('4242424242424241')).to.equal(false);
        });

        it('should reject a number containing letters', () => {
            expect(validator.isValidCardNumber('4242abcd42424242')).to.equal(false);
        });

        it('should reject a number that is too short', () => {
            expect(validator.isValidCardNumber('424242')).to.equal(false);
        });
    });

    describe('isValidExpiry', () => {
        it('should accept a future expiry date', () => {
            expect(validator.isValidExpiry('05/28', NOW)).to.equal(true);
        });

        it('should accept the current month (card is valid until the end of its expiry month)', () => {
            expect(validator.isValidExpiry('12/26', NOW)).to.equal(true);
        });

        it('should reject an expiry date in the past', () => {
            expect(validator.isValidExpiry('11/26', NOW)).to.equal(false);
        });

        it('should reject an invalid month', () => {
            expect(validator.isValidExpiry('13/27', NOW)).to.equal(false);
        });

        it('should reject the wrong format', () => {
            expect(validator.isValidExpiry('1227', NOW)).to.equal(false);
        });
    });

    describe('isValidCvv', () => {
        it('should accept a 3-digit CVV', () => {
            expect(validator.isValidCvv('123')).to.equal(true);
        });

        it('should accept a 4-digit CVV', () => {
            expect(validator.isValidCvv('1234')).to.equal(true);
        });

        it('should reject a 2-digit CVV', () => {
            expect(validator.isValidCvv('12')).to.equal(false);
        });

        it('should reject a CVV with letters', () => {
            expect(validator.isValidCvv('12a')).to.equal(false);
        });
    });

    describe('validate', () => {
        it('should return valid with no errors for good card details', () => {
            const result = validator.validate({ cardNumber: '4242424242424242', expiryDate: '05/28', cvv: '123' }, NOW);
            expect(result).to.deep.equal({ valid: true, errors: [] });
        });

        it('should list every problem when several details are invalid', () => {
            const result = validator.validate({ cardNumber: '1234', expiryDate: '01/20', cvv: '1' }, NOW);
            expect(result.valid).to.equal(false);
            expect(result.errors).to.deep.equal([
                'Invalid card number',
                'Card has expired or expiry date is invalid',
                'Invalid CVV',
            ]);
        });
    });
});
