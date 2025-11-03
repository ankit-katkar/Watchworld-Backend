const express = require('express');
const router = express.Router();
const upload = require('../middlewares/imageUpload')
const {
    getProductByCategoryController,
    productDataForFilters,
} = require('../controllers/userController')

const {
    addTOCartPostAPIController,
    addToCartGetAPIController,
    updateCartProductById,
    removeCartItemById
} = require('../controllers/productCartController')

// post 
router.post('/add-to-cart', addTOCartPostAPIController)

// get 
router.get('/get-product-by-category', getProductByCategoryController)
router.get('/get-data-for-filter', productDataForFilters)
router.get('/get-to-cart', addToCartGetAPIController)


// update
router.put('/update-cart-product', updateCartProductById)

// delete 
router.delete('/delete-cart-item-by-id', removeCartItemById)

module.exports = router;