const productModels = require('../models/sellerProductList');
const authModule = require('../models/authModule')
const cartItemModule = require('../models/cartModule')

const addTOCartPostAPIController = async (req, res) => {
  try {
    const cartItems = req.body;

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ status: false, message: 'Request body must be a non-empty array of cart items' });
    }

    const results = {
      added: [],
      duplicates: [],
      failed: []
    };

    for (const item of cartItems) {
      const {
        userId,
        productId,
        imageUrl,
        productBrandName,
        productName,
        productPrice,
        productColor,
        productQuantity = 1
      } = item;

      // Validation
      if (!userId || !productId || !imageUrl || !productBrandName || !productName || !productPrice || !productColor) {
        return res.status(400).json({ status: false, message: 'Missing required fields'  });
      }

      // Check if product already exists in cart for this user
      const exists = await cartItemModule.findOne({ userId, productId });
      if (exists) {
        results.duplicates.push(productId);
        continue;
      }

      // Save to DB
      const newCartItem = new cartItemModule({
        userId,
        productId,
        imageUrl,
        productBrandName,
        productName,
        productPrice,
        productColor,
        productQuantity
      });

      try {
        await newCartItem.save();
        results.added.push(productId);
      } catch (err) {
        results.failed.push({ productId, reason: err.message });
      }
    }

    res.status(200).json({
      status: true,
      message: 'Cart processed',
      data: results
    });

  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};


const addToCartGetAPIController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) return res.status(404).json({ status: false, message: 'Provide userId' })
    const getProductByUserId = await cartItemModule.find({ userId });

    const getProduct = getProductByUserId.map((ele) => ({
      productId: ele.productId,
      imageUrl: ele.imageUrl,
      productBrandName: ele.productBrandName,
      productName: ele.productName,
      productPrice: ele.productPrice,
      productColor: ele.productColor,
      productQuantity: ele.productQuantity
    }));

    const totalItems = getProduct.reduce((acc, item) => acc + item.productQuantity, 0);
    const totalProductPrice = getProduct.reduce(
      (acc, item) => acc + (item.productPrice * item.productQuantity),
      0
    );

    const shipping = 40;
    const shippingCost = Number(shipping);
    const totalPrice = totalProductPrice + shippingCost;

    res.status(200).json({
      status: true,
      message: 'Cart data retrieved successfully',
      data:
      {
        totalItems,
        totalProductPrice,
        shipping: shippingCost,
        totalPrice,
        cartProductList: getProduct,
      }
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

const updateCartProductById = async (req, res) => {
  try {
    const { userId, productId, productQuantity } = req.body

    if (!userId) return res.status(404).json({ status: false, message: 'userId not found, Provide userId' });
    if (!productId) return res.status(404).json({ status: false, message: 'productId not found, Provide productId' })
    if (!productQuantity) return res.status(404).json({ status: false, message: 'productQuantity not found, Provide productQuantity' })

    const updatedProduct = await cartItemModule.findOneAndUpdate(
      { userId, productId },
      { $set: { productQuantity } },
      { new: true }
    );

    res.status(200).json({ status: true, message: 'Product Updated Successfully', data: updatedProduct });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
}

const removeCartItemById = async (req, res) => {
  try {
    const { userId, productId } = req.query;

    if (!userId) return res.status(404).json({ status: false, message: 'userId not found, Provide userId' })
    if (!productId) return res.status(404).json({ status: false, message: 'productId not found, Provide productId' })

    const findUsers = await cartItemModule.find({ userId, productId })
    if (!findUsers) return res.status(400).json({ status: false, message: 'Product not found in cart' });

    await cartItemModule.deleteOne({ userId, productId });
    return res.status(200).json({ status: true, message: 'Product removed from cart successfully' })

  } catch (err) {
    res.status(500).json({ status: false, message: error.message });
  }
}

module.exports = {
  addTOCartPostAPIController,
  addToCartGetAPIController,
  updateCartProductById,
  removeCartItemById
}

