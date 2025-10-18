const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const productSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Pije të ngrohta', 'Pije të ftohta', 'Ushqim', 'Desert', 'Alkool']
  },
  description: {
    type: String
  }
});

module.exports = mongoose.model('Product', productSchema);