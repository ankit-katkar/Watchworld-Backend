const mongoose = require('mongoose')

const uploadImages = mongoose.Schema({
    imageUrl: {
        type: String,
        required: [true, 'Product image is required'],
    },
    imageName: {
        type: String,
        required: [false],
    },
})

module.exports = mongoose.model('uploadimages', uploadImages) 