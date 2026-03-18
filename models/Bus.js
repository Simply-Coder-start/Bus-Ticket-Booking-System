const mongoose = require('mongoose');

const BusSchema = new mongoose.Schema({
  busNumber: { type: String, required: true, unique: true },
  operatorName: { type: String, required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: Date, required: true },
  arrivalTime: { type: Date, required: true },
  price: { type: Number, required: true },
  totalSeats: { type: Number, default: 40 },
  availableSeats: { type: Number, default: 40 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bus', BusSchema);
