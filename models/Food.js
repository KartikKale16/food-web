const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    image: {
        type: String,
        default: '/uploads/default-food.jpg'
    },
    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Starter', 'Main Course', 'Dessert', 'Beverage', 'Fast Food', 'Other'],
        default: 'Other'
    }
}, { timestamps: true });

module.exports = mongoose.model('Food', foodSchema);
