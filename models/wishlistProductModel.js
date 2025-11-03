const mongoose = require('mongoose')

const wishlistProductModel = mongoose.Schema({
    userId: {
        type: String,
        required: [true, 'userId is requried'],
    },
    productId: {
        type: String,
        required: [true, 'productId is requried'],
    },
    imageUrl: {
        type: String,
        required: [true, 'imageUrl is requried'],
    },
    imageName: {
        type: String,
        required: [true, 'imageName is requried'],
    },
    productBrandName: {
        type: String,
        required: [true, 'productBrandName is requried'],
    },
    productName: {
        type: String,
        required: [true, 'productName is requried'],
    },
    productPrice: {
        type: Number,
        required: [true, 'productPrice is requried'],
    }
},
{
  timestamps: true,
})

module.exports = mongoose.model('wishlistProducts', wishlistProductModel)