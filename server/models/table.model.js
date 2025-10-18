const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const tableSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    required: true,
    enum: ['e lirë', 'e zënë', 'e rezervuar'],
    default: 'e lirë'
  },
  currentOrderId: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    default: null
  }
});

module.exports = mongoose.model('Table', tableSchema);