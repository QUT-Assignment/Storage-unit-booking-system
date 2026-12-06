
const { expect } = require('chai');
const sinon = require('sinon');

const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const { registerUser, loginUser } = require('../controllers/authController');


describe('User Registration Controller Tests', () => {
    let req;
    let res;

    beforeEach(() => {
        req = {
            body: {
                name: 'Test Customer',
                email: 'customer@example.com',
                password: 'Customer123!',
                confirmPassword: 'Customer123!'
            }
        };

        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    // Test 1: Successfully register a customer
    it('should register a customer with valid details', async () => {
        const customer = {
            id: '507f1f77bcf86cd799439011',
            name: 'Test Customer',
            email: 'customer@example.com'
        };

        sinon.stub(User, 'findOne').resolves(null);
        sinon.stub(User, 'create').resolves(customer);
        sinon.stub(jwt, 'sign').returns('test-jwt-token');

        await registerUser(req, res);

        expect(User.create.calledOnce).to.equal(true);

        expect(User.create.calledWith({
            name: 'Test Customer',
            email: 'customer@example.com',
            password: 'Customer123!'
        })).to.equal(true);

        expect(res.status.calledWith(201)).to.equal(true);

        const response = res.json.firstCall.args[0];

        expect(response.id).to.equal(customer.id);
        expect(response.name).to.equal(customer.name);
        expect(response.email).to.equal(customer.email);
        expect(response.token).to.equal('test-jwt-token');
    });

    // Test 2: Reject missing mandatory registration details
    it('should reject registration when mandatory fields are missing', async () => {
        req.body = {
            name: '',
            email: 'customer@example.com',
            password: 'Customer123!',
            confirmPassword: 'Customer123!'
        };

        const findOneStub = sinon.stub(User, 'findOne');

        await registerUser(req, res);

        expect(res.status.calledWith(400)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Please provide all mandatory information to proceed.'
        );

        expect(findOneStub.called).to.equal(false);
    });

    // Test 3: Reject an invalid email format
    it('should reject registration when the email format is invalid', async () => {
        req.body.email = 'invalid-email';

        const findOneStub = sinon.stub(User, 'findOne');

        await registerUser(req, res);

        expect(res.status.calledWith(400)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Please enter a valid email address.'
        );

        expect(findOneStub.called).to.equal(false);
    });

    // Test 4: Reject an already registered email address
    it('should reject registration when the email is already registered', async () => {
        sinon.stub(User, 'findOne').resolves({
            email: 'customer@example.com'
        });

        const createStub = sinon.stub(User, 'create');

        await registerUser(req, res);

        expect(res.status.calledWith(409)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Email address already registered.'
        );

        expect(createStub.called).to.equal(false);
    });

    // Test 5: Reject passwords that do not match
    it('should reject registration when passwords do not match', async () => {
        req.body.confirmPassword = 'DifferentPassword123!';

        sinon.stub(User, 'findOne').resolves(null);

        const createStub = sinon.stub(User, 'create');

        await registerUser(req, res);

        expect(res.status.calledWith(400)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Passwords do not match.'
        );

        expect(createStub.called).to.equal(false);
    });

    // Test 6: Handle database errors during registration
    it('should return 500 when a database error occurs during registration', async () => {
        sinon.stub(User, 'findOne').rejects(new Error('Database error'));

        await registerUser(req, res);

        expect(res.status.calledWith(500)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Database error'
        );
    });
});

describe('User Login Controller Tests', () => {
    let req;
    let res;

    beforeEach(() => {
        req = {
            body: {
                email: 'customer@example.com',
                password: 'Customer123!'
            }
        };

        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    // Test 1: Successful customer login
    it('should log in a customer with valid credentials', async () => {
        const customer = {
            id: '507f1f77bcf86cd799439011',
            name: 'Test Customer',
            email: 'customer@example.com',
            password: 'hashed-password'
        };

        sinon.stub(User, 'findOne').resolves(customer);
        sinon.stub(bcrypt, 'compare').resolves(true);
        sinon.stub(jwt, 'sign').returns('test-jwt-token');

        await loginUser(req, res);

        expect(res.json.calledOnce).to.equal(true);

        const response = res.json.firstCall.args[0];

        expect(response.id).to.equal(customer.id);
        expect(response.name).to.equal(customer.name);
        expect(response.email).to.equal(customer.email);
        expect(response.token).to.equal('test-jwt-token');
    });

    // Test 2: Reject an unregistered email address
    it('should reject login when the email address is not registered', async () => {
        sinon.stub(User, 'findOne').resolves(null);

        const compareStub = sinon.stub(bcrypt, 'compare');

        await loginUser(req, res);

        expect(res.status.calledWith(401)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Invalid email. Please check you have signed up with the entered email.'
        );

        expect(compareStub.called).to.equal(false);
    });

    // Test 3: Reject an incorrect password
    it('should reject login when the password is incorrect', async () => {
        const customer = {
            id: '507f1f77bcf86cd799439011',
            email: 'customer@example.com',
            password: 'hashed-password'
        };

        sinon.stub(User, 'findOne').resolves(customer);
        sinon.stub(bcrypt, 'compare').resolves(false);

        await loginUser(req, res);

        expect(res.status.calledWith(401)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Invalid password. Please check your password.'
        );
    });

    // Test 4: Reject missing login details
    it('should reject login when mandatory fields are missing', async () => {
        req.body = {
            email: '',
            password: ''
        };

        const findOneStub = sinon.stub(User, 'findOne');

        await loginUser(req, res);

        expect(res.status.calledWith(400)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Please enter your login details.'
        );

        expect(findOneStub.called).to.equal(false);
    });

    // Test 5: Reject an invalid email format
    it('should reject login when the email format is invalid', async () => {
        req.body.email = 'invalid-email';

        const findOneStub = sinon.stub(User, 'findOne');

        await loginUser(req, res);

        expect(res.status.calledWith(400)).to.equal(true);

        expect(res.json.firstCall.args[0].message).to.equal(
            'Please enter a valid email address.'
        );

        expect(findOneStub.called).to.equal(false);
    });

    // Test 6: Normalise email before checking the database
    it('should accept uppercase emails and remove surrounding whitespace', async () => {
        req.body.email = '  CUSTOMER@EXAMPLE.COM  ';

        const customer = {
            id: '507f1f77bcf86cd799439011',
            name: 'Test Customer',
            email: 'customer@example.com',
            password: 'hashed-password'
        };

        const findOneStub = sinon.stub(User, 'findOne').resolves(customer);

        sinon.stub(bcrypt, 'compare').resolves(true);
        sinon.stub(jwt, 'sign').returns('test-jwt-token');

        await loginUser(req, res);

        expect(findOneStub.calledWith({
            email: 'customer@example.com'
        })).to.equal(true);

        expect(res.json.calledOnce).to.equal(true);
    });
});
