const _wishlistProduct = require('../models/wishlistProductModel');

const addWishlistProduct = async (req, res) => {
    try {
        const { userId, productId, imageUrl, imageName, productBrandName, productName, productPrice } = req.body

        if (!userId) return res.status(404).json({ status: false, message: 'userId is required' });
        if (!productId) return res.status(404).json({ status: false, message: 'productId is required' });
        if (!imageUrl) return res.status(404).json({ status: false, message: 'imageUrl is required' });
        if (!imageName) return res.status(404).json({ status: false, message: 'imageName is required' });
        if (!productBrandName) return res.status(404).json({ status: false, message: 'productBrandName is required' });
        if (!productName) return res.status(404).json({ status: false, message: 'productName is required' });
        if (!productPrice) return res.status(404).json({ status: false, message: 'productPrice is required' });

        const existProduct = await _wishlistProduct.findOne({ userId, productId });
        if (existProduct) return res.status(400).json({ status: false, message: 'Product is already added in the wishlist' });

        const addProduct = await _wishlistProduct({
            userId,
            productId,
            imageUrl,
            imageName,
            productBrandName,
            productName,
            productPrice
        })
        await addProduct.save();
        res.status(200).json({ status: true, message: 'Product successfully added' })
    } catch (err) {
        res.status(500).json({ status: false, message: err.message })
    }
}

const getWishlistProduct = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) return res.status(404).json({ status: false, message: 'Provide userId' })

        let getProductByUserId = []
        getProductByUserId = await _wishlistProduct.find({ userId });
        if (getProductByUserId) {
            return res.status(200).json({ status: true, message: 'Data get successfully', data: getProductByUserId })
        }
    } catch (err) {
        res.status(500).json({ status: false, message: err.message })
    }
}

const deleteWishlistProductById = async (req, res) => {
    try {
        const { userId, productId } = req.query
        if (!userId) return res.status(404).json({ status: false, message: 'userId is required' });
        if (!productId) return res.status(404).json({ status: false, message: 'productId is required' });

        const findUsers = await _wishlistProduct.find({ userId, productId })
        if (!findUsers) return res.status(400).json({ status: false, message: 'Product not found in cart' });

        await _wishlistProduct.deleteOne({ userId, productId });
        return res.status(200).json({ status: true, message: 'Product deleted successfully' })
    } catch (err) {
        res.status(500).json({ status: false, message: err.message })
    }
}

module.exports = {
    addWishlistProduct,
    getWishlistProduct,
    deleteWishlistProductById
}