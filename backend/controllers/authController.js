
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const registerUser = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    try {
        // Check all mandatory fields are filled in
        if(
            !name?.trim() ||
            !email?.trim() ||
            !password?.trim() ||
            !confirmPassword?.trim()
        ) {
            return res.status(400).json({
                message: 'Please provide all mandatory information to proceed.'
            });
        }

        // Check whether email is in a valid format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            });
        }

        // Check whether email is already registered
        const normalisedEmail = email.trim().toLowerCase(); // Ensure capitalisation, lowercase and uppercase emails are treated the same
        const userExists = await User.findOne({ email: normalisedEmail });
        if (userExists) {
            return res.status(409).json({ 
                message: 'Email address already registered.' 
            });
        }

        // Check whether passwords match
        if (password !== confirmPassword) {
            return res.status(400).json({
                message: 'Passwords do not match.'
            });
        }

        // Create user
        const user = await User.create({ name, email, password });
        res.status(201).json({ 
            id: user.id, 
            name: user.name, 
            email: user.email, 
            token: generateToken(user.id) 
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Check all mandatory fields are filled in
        if(
            !email?.trim() ||
            !password?.trim()
        ) {
            return res.status(400).json({
                message: 'Please enter your login details.'
            });
        }

        // Check whether email is in a valid format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            });
        }

        // Check whether email is registered
        const normalisedEmail = email.trim().toLowerCase(); 
        const user = await User.findOne({ email: normalisedEmail });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email. Please check you have signed up with the entered email.'
            })
        }

        // Check whether password is correct
        if (!(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: 'Invalid password. Please check your password.'
            })
        }

        // Authenticate user
        res.json({ 
            id: user.id, 
            name: user.name, 
            email: user.email, 
            token: generateToken(user.id) 
        });
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProfile = async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }

      res.status(200).json({
        name: user.name,
        email: user.email
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  };

const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const { name, email } = req.body;
        user.name = name || user.name;
        user.email = email || user.email;

        const updatedUser = await user.save();
        res.json({ 
            id: updatedUser.id, 
            name: updatedUser.name, 
            email: updatedUser.email, 
            token: generateToken(updatedUser.id) 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser, updateUserProfile, getProfile };
