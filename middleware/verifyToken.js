const Vendor = require('../module/Vendor');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const secretKey = process.env.WhatIsYourName;

const verifyToken = async (req, res, next) => {
    const token = req.headers.token;

    if (!token) {
        return res.status(401).json({
            message: 'Access denied. No token provided.'
        });
    }

    try {
        const decoded = jwt.verify(token, secretKey);

        const vendor = await Vendor.findById(decoded.vendorId);

        if (!vendor) {
            return res.status(401).json({
                message: 'Invalid token. Vendor not found.'
            });
        }

        req.vendorId = vendor._id;

        next();

    } catch (error) {
        console.log(error);

        return res.status(400).json({
            message: 'Invalid token.'
        });
    }
};

module.exports = verifyToken;