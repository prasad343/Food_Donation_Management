const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    foodname: { type: String, required: true },
    email: { type: String, required: true },  // Donor Email
    meal: { type: String, enum: ['veg', 'Non-veg'], required: true },
    category: { type: String, enum: ['raw-food', 'cooked-food', 'packed-food'], required: true },
    quantity: { type: String, required: true },
    district: { type: String, required: true },
    address: { type: String, required: true },
    status: { type: String, default: 'Pending' },
    assignedToEmail: { type: String, default: '' },  // New field for delivery person email
});

module.exports = mongoose.model('Donation', donationSchema);
