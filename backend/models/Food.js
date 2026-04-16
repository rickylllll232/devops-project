const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
  name: String,
  category: {
    type: String,
    enum: ['protein', 'carbs', 'fat', 'drink'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Food', FoodSchema);
