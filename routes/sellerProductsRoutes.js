const express = require('express');
const router = express.Router();
const upload = require('../middlewares/imageUpload')
const { 
    addProductController,
    getProductController, 
    getProductByIdController,
    updateProductController, 
    deleteProductController 
} = require('../controllers/sellerProductController')

const uploadImage = require('../controllers/imageUploadController')

router.post('/upload', upload.single('imageName'), uploadImage);
router.post('/add-prodcut', addProductController);
router.get('/get-product', getProductController)
router.get('/get-product-by-id/:productId', getProductByIdController)
router.put('/update-product/:productId', upload.single('imageName'), updateProductController);
router.delete('/delete-product', deleteProductController);
module.exports = router;