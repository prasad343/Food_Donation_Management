const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' },
    contact: { type: String },      // Added contact
    gender: { type: String },       // Added gender
    location: { type: String }
});

module.exports = mongoose.model('User', userSchema);
