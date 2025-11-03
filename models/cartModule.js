const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  productBrandName: {
    type: String,
    required: true,
  },
  productName: {
    type: String,
    required: true,
  },
  productPrice: {
    type: Number,
    required: true,
  },
  productColor: {
    type: String,
    required: true,
  },
  productQuantity: {
    type: Number,
    default: 1,
    min: 1,
    required: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('CartItems', cartItemSchema);
