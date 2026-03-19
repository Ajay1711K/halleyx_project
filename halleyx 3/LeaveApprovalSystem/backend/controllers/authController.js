const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret-enterprise-key-change-me';

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        // Match user
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' });
        
        res.status(200).json({
            success: true,
            token,
            user: { _id: user._id, name: user.name, role: user.role, email: user.email }
        });
    } catch (error) {
        next(error);
    }
};

exports.register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        const user = await User.create({ name, email, password, role });
        
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' });
        
        res.status(201).json({
            success: true,
            token,
            user: { _id: user._id, name: user.name, role: user.role, email: user.email }
        });
    } catch (error) {
        next(error);
    }
};

exports.getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};
