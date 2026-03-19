const db = require('../db/database');
const crypto = require('crypto');

// In-memory store for OTPs (In a real app, use Redis or DB with expiration)
const otpStore = {};

// Simulate decryption of frontend data
function decryptData(encryptedData) {
    // In a real scenario, use actual decryption (e.g., RSA/AES).
    // Here we assume it's base64 encoded JSON for demonstration purposes.
    try {
        const buff = Buffer.from(encryptedData, 'base64');
        const text = buff.toString('utf-8');
        return JSON.parse(text);
    } catch (e) {
        console.error('Decryption failed', e);
        return null;
    }
}

// Generate Token from Card Details
function generateToken(cardNumber) {
    const last4 = cardNumber.slice(-4);
    const randomHash = crypto.randomBytes(4).toString('hex').toUpperCase();
    return `TOKEN_${randomHash}_${last4}`;
}

exports.processCheckout = async (req, res) => {
    try {
        const { userId, totalAmount, encryptedPaymentDetails } = req.body;

        // 1. Decrypt Data
        const paymentDetails = decryptData(encryptedPaymentDetails);
        if (!paymentDetails) {
            return res.status(400).json({ success: false, message: 'Invalid encrypted payment data' });
        }

        // 2. Fraud Detection
        // Rule 1: Amount > 50,000
        if (totalAmount > 50000) {
            // Also log this in DB optionally, but for now just return fraud warning
            return res.status(403).json({
                success: false,
                isFraud: true,
                message: 'Warning: Transaction flagged as suspicious. Payment blocked for security reasons.'
            });
        }
        
        // Rule 2: Rapid transactions could be placed here by querying recent DB transactions for this user.
        // For simplicity in this demo, Rule 1 is the primary trigger.

        // 3. Tokenization
        const paymentToken = generateToken(paymentDetails.cardNumber);

        // 4. Create Order (Pending state)
        const [orderResult] = await db.query(
            'INSERT INTO Orders (user_id, total_amount, order_status) VALUES (?, ?, ?)',
            [userId || 1, totalAmount, 'Pending'] // Default user 1 if not provided
        );
        const orderId = orderResult.insertId;

        // 5. Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
        otpStore[orderId] = {
            otp,
            paymentToken,
            totalAmount,
            userId: userId || 1,
            expiresAt: Date.now() + 5 * 60000 // 5 mins expiration
        };

        // For demo purposes, we log the OTP and even send it in response to easily show in UI
        console.log(`Generated OTP for Order ${orderId}: ${otp}`);

        res.json({
            success: true,
            orderId,
            message: 'Proceed to OTP verification',
            demoOTP: otp // FOR HACKATHON DEMO ONLY
        });

    } catch (error) {
        console.error('Checkout error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { orderId, otp } = req.body;

        const pendingTx = otpStore[orderId];
        
        if (!pendingTx) {
            return res.status(400).json({ success: false, message: 'Transaction not found or expired' });
        }

        if (Date.now() > pendingTx.expiresAt) {
            delete otpStore[orderId];
            return res.status(400).json({ success: false, message: 'OTP expired' });
        }

        if (pendingTx.otp !== otp) {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        // OTP Verified. Process "Payment Gateway Simulation"
        // Let's assume gateway returns success
        
        // Save Transaction to DB using TOKEN (NO CARD DETAILS)
        await db.query(
            'INSERT INTO Transactions (order_id, payment_token, amount, fraud_flag, payment_status) VALUES (?, ?, ?, ?, ?)',
            [orderId, pendingTx.paymentToken, pendingTx.totalAmount, false, 'Success']
        );

        // Update Order Status
        await db.query(
            'UPDATE Orders SET order_status = ? WHERE order_id = ?',
            ['Confirmed', orderId]
        );

        // Cleanup OTP
        delete otpStore[orderId];

        res.json({
            success: true,
            message: 'Payment Successful. Order Confirmed.',
            transactionId: `TXN_${crypto.randomBytes(4).toString('hex').toUpperCase()}`
        });

    } catch (error) {
        console.error('OTP Verification error:', error);
        res.status(500).json({ success: false, message: 'Internal server error during payment verification' });
    }
};
