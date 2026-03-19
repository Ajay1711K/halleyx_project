const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db/database');
const paymentController = require('./controllers/paymentController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
// 1. Get Products
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Products');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// 2. Process Checkout (Step 1: Save Order, Check Fraud, Generate OTP)
app.post('/api/checkout', paymentController.processCheckout);

// 3. Verify OTP and Complete Payment
app.post('/api/verify-otp', paymentController.verifyOTP);

// Start server
app.listen(PORT, () => {
    console.log(`SecurePay server running on http://localhost:${PORT}`);
});
