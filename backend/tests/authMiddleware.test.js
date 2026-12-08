const { expect } = require('chai');
const sinon = require('sinon');

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const { protect, administrator } = require('../middleware/authMiddleware');

describe('Authentication Middleware Tests', () => {
    let req;
    let res;
    let next;

    const validId = '507f1f77bcf86cd799439011';

    beforeEach(() => {
        req = {
            headers: {}
        };

        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };

        next = sinon.spy();
    });

    afterEach(() => {
        sinon.restore();
    });

    // Test 1: Reject requests without an authentication token
    it('should return 401 when no token is provided', async () => {
        await protect(req, res, next);

        expect(res.status.calledWith(401)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Not authorized, no token'
        );

        expect(next.called).to.equal(false);
    });

    // Test 2: Reject requests with an invalid authentication token
    it('should return 401 when an invalid authentication token is provided', async () => {
        req.headers.authorization = 'Bearer invalid-token';

        sinon.stub(jwt, 'verify').throws(new Error('Invalid token'));

        await protect(req, res, next);

        expect(res.status.calledWith(401)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Not authorized, token failed'
        );

        expect(next.called).to.equal(false);
    });

    // Test 3: Allow an authenticated administrator
    it('should allow an authenticated administrator', async () => {
        req.headers.authorization = 'Bearer valid-token';

        const admin = {
            _id: validId,
            role: 'administrator'
        };

        sinon.stub(jwt, 'verify').returns({ id: validId });

        const selectStub = sinon.stub().resolves(admin);

        sinon.stub(User, 'findById').returns({
            select: selectStub
        });

        await protect(req, res, next);

        expect(next.calledOnce).to.equal(true);
        expect(req.user).to.equal(admin);

        administrator(req, res, next);

        expect(next.calledTwice).to.equal(true);
    });

    // Test 4: Prevent a customer from accessing administrator functions
    it('should return 403 when a customer accesses an administrator function', async () => {
        req.headers.authorization = 'Bearer valid-token';

        const customer = {
            _id: validId,
            role: 'customer'
        };

        sinon.stub(jwt, 'verify').returns({ id: validId });

        const selectStub = sinon.stub().resolves(customer);

        sinon.stub(User, 'findById').returns({
            select: selectStub
        });

        await protect(req, res, next);

        expect(next.calledOnce).to.equal(true);

        administrator(req, res, next);

        expect(res.status.calledWith(403)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Not authorized as an administrator'
        );

        expect(next.calledOnce).to.equal(true);
    });
});