const imageUploadModels = require('../models/imageUploadModel');

const uploadImage = async (req, res) => {
    try {
        const imagePath = `http://localhost:3000/uploads/${req.file.filename}`;
        const addProduct = new imageUploadModels({
            imageUrl: imagePath,
            imageName : req.file.originalname
        })
        await addProduct.save();
        res.status(200).json({
            status: true,
            message: 'Product added successfully',
            data: addProduct,
        });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }

}
module.exports = uploadImage