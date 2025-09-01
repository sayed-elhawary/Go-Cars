// backend/models/Car.js
const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  priceOneWay: { type: Number, required: true },
  priceRoundTrip: { type: Number, required: true },
  images: [{ type: String }] // Array of image paths
});

module.exports = mongoose.model('Car', carSchema);
