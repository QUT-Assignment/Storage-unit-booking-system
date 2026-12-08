
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            if (!req.user) {
                return res.status(401).json({
                    message: 'Not authorized, user not found'
                });
            }
            return next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// Check whether the authenticated user is an administrator
const administrator = (req, res, next) => {
    if (req.user && req.user.role === 'administrator') {
        return next();
    } 
    return res.status(403).json({
        message: 'Not authorized as an administrator'
    });
};

module.exports = { protect, administrator };
