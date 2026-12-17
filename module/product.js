
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    description: {
        type: String
    },

    category: {
        type: String,
        enum: ['veg', 'non-veg']
    },

    image: {
        type: String
    },

    bestSeller: {
        type: Boolean,
        default: false
    },

    firm: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Firm',
        required: true
    }
});

module.exports = mongoose.model('Product', productSchema);
