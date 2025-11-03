// models/Product.js
const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const productSchema = new mongoose.Schema({
    productImages: [
        {
            imageUrl: { type: String, required: true },
            imageName: { type: String, required: true }
        }
    ],
    productName: {
        type: String,
        required: [true, 'Product name is requried'],
        trim: true,
    },
    productPrice: {
        type: Number,
        required: [true, 'Product price is requried'],
    },
    brandName: {
        type: String,
        required: [true, 'Product brand name is requried'],
    },
    glassMaterial: {
        type: String,
        required: [true, 'Product glass material is requried'],
    },
    strapMaterial: {
        type: String,
        required: [true, 'Product strap material is requried'],
    },
    dialColor: {
        type: String,
        required: [true, 'Product dial color is requried'],
    },
    strapColor: {
        type: String,
        required: [true, 'Product strap color is requried'],
    },
    category: {
        type: String,
        required: [true, 'Product category is requried'],
        enum: ['luxury', 'smart', 'casual', 'sports', 'analog', 'digital'], // Customize categories
    },
    gender: {
        type: String,
        required: [true, 'Gender is requried'],
        enum: ['Male', 'Female', 'Unisex'],
    },
    productFunction: {
        type: String,
        required: [true, 'Product function is requried'],
        trim: true,
    },
    productCollectionName: {
        type: String,
        required: [true, 'Brand collection is requried'],
    },
    caseShape: {
        type: String,
        required: [true, 'Product case shape is requried'],
    },
    caseMaterial: {
        type: String,
        required: [true, 'Product case material is requried'], // e.g., "3 Months" "6 Months", "1 Year", "2 Year", "3 Year"
    },
    caseLength: {
        type: String,
        required: [true, 'Product case length is requried'],
    },
    caseWidth: {
        type: String,
        required: [true, 'Product case width is requried'],
    },
    caseThikeness: {
        type: String,
        required: [true, 'Product case thikeness is requried'],
    },
    productWarrantyPeriod: {
        type: String,
        required: [true, 'Product product warranty period is requried'],
    },
    productDescription: {
        type: String,
        required: [false, 'Product product description is requried'],
    },
    productWarrantyDetails: {
        type: String,
        required: [true, 'Product product warranty details is requried'],
    },
},
    {
        timestamps: true,
    });

productSchema.plugin(mongoosePaginate)
module.exports = mongoose.model('Products', productSchema);
