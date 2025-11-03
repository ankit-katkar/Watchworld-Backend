const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const twilio = require('twilio');
const SellerAuth = require('../models/authModule');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
const PHONE_NUMBER = process.env.ADMIN_PHONE_NUMBER;
const JWT_SECRET_Key = process.env.JWT_SECRET_Key;
const SALT_ROUNDS = 10;

// In-memory OTP store: mobile -> otp
const otps = new Map();

// Registration: Save new seller
const registerPostController = async (req, res) => {
    try {
        const { firstName, lastName, email, mobileNumber, password, confirmPassword, isSeller } = req.body;
        if (!firstName || !lastName || !email || !mobileNumber || !password || !confirmPassword || isSeller == null) {
            return res.status(400).json({ status: false, message: "All fields are required" });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ status: false, message: "Passwords do not match" });
        }
        // Check if user already exists
        let existingContact = await SellerAuth.findOne({ mobileNumber });
        if (existingContact) return res.status(404).json({ status: false, message: 'This contact number already exist' })

        let existingUser = await SellerAuth.findOne({ email });
        if (existingUser) {
            if (isSeller && !existingUser.isSeller) {
                // User wants to become a seller now
                existingUser.isSeller = true;
                await existingUser.save();
                return res.status(200).json({ status: true, message: "User upgraded to seller successfully" });
            }
            return res.status(400).json({
                status: false,
                message: existingUser.isSeller ? "This seller already exists" : "This user already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const newUser = await SellerAuth.create({
            firstName,
            lastName,
            email,
            mobileNumber,
            password: hashedPassword,
            confirmPassword: hashedPassword,
            isSeller: isSeller,
        });
        return res.status(200).json({
            status: true,
            message: isSeller ? "Seller registered successfully" : "User registered successfully"
        });
    } catch (err) {
        return res.status(500).json({ status: false, message: err.message });
    }
};


// Send OTP if mobile number is exists
const loginSendOtpPostController = async (req, res) => {
    try {
        const { mobileNumber } = req.body;

        if (!mobileNumber) {
            return res.status(400).json({ message: 'Mobile number required' });
        }
        const formattedNumber = formatToE164(mobileNumber);
        if (!formattedNumber) {
            return res.status(400).json({ message: 'Invalid mobile number format' });
        }
        const contactNumber = await SellerAuth.findOne({ mobileNumber });
        if (!contactNumber) {
            return res.status(404).json({ message: 'Mobile number not found' });
        }
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        // await client.messages.create({
        //     body: `Your OTP: ${otp}`,
        //     from: PHONE_NUMBER,
        //     to: formattedNumber
        // });
        otps.set(mobileNumber, otp);
        res.json({ status: true, message: 'OTP sent successfully', data: { mobileNumber: mobileNumber } });

        console.warn('otp', otp);

    } catch (error) {
        console.error('OTP send error:', error.message);
        res.status(500).json({ message: 'Failed to send OTP', error: error.message });
    }
};

// add +91 india country code in user phone number 
function formatToE164(number) {
    const trimmed = number.replace(/\s+/g, '');
    if (/^\+[\d]{10,15}$/.test(trimmed)) return trimmed;
    if (/^[6-9]\d{9}$/.test(trimmed)) return `+91${trimmed}`;
    return null;
}


//  Verify OTP and send JWT token
const loginVerifyPostController = async (req, res) => {
    console.warn(req.body);

    const { mobileNumber, otp } = req.body;
    const stored = otps.get(mobileNumber);
    console.warn('stored', stored);

    if (!stored || stored !== otp) {
        return res.status(400).json({ message: 'Invalid or missing OTP' });
    }
    const user = await SellerAuth.findOne({ mobileNumber });
    if (!user) return res.status(404).json({ message: 'Seller not found' });

    const token = jwt.sign(
        {
            userId: user._id,
            mobileNumber
        },
        JWT_SECRET_Key,
        {
            expiresIn: '1d'
        }
    );
    otps.delete(mobileNumber);
    res.status(200).json({
        message: 'Login successful',
        token,
        data: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            mobileNumber: user.mobileNumber,
            isSeller: user.isSeller
        }
    });
};

module.exports = {
    registerPostController,
    loginSendOtpPostController,
    loginVerifyPostController,
};
