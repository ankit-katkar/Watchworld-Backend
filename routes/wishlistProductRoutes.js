const express = require('express');
const router = express.Router();
const {
    addWishlistProduct,
    getWishlistProduct,
    deleteWishlistProductById
} = require('../controllers/wishlistProductController')

router.post('/addWishlistProduct', addWishlistProduct)
router.get('/getWishlistProduct', getWishlistProduct)
router.delete('/deleteWishlistProduct', deleteWishlistProductById)

module.exports = router