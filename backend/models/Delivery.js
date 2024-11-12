// models/Delivery.js
const mongoose = require('mongoose');

// Define the delivery schema
const deliverySchema = new mongoose.Schema({
  pickupAddress: {
    type: String,
    required: true,
  },
  deliveryAddress: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Assigned', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Assigned',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

// Create the Delivery model based on the schema
const Delivery = mongoose.model('Delivery', deliverySchema);

module.exports = Delivery;