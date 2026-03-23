const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'store_owner'],
        default: 'user'
    },
    address: {
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
