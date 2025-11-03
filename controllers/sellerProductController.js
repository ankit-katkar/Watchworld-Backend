const productModels = require('../models/sellerProductList');
const cartModels = require('../models/cartModule');
const wishListModels = require('../models/wishlistProductModel');
const fs = require('fs');
const path = require('path');

// add product data
const addProductController = async (req, res) => {
    try {
        const { productImages, productName, productPrice, brandName, glassMaterial, strapMaterial, dialColor,
            strapColor, category, gender, productFunction, productCollectionName, caseShape, caseMaterial, caseLength, caseWidth,
        caseThikeness, productWarrantyPeriod, productDescription, productWarrantyDetails} = req.body;

        if (!productImages, !productName || !productPrice || !brandName || !glassMaterial || !strapMaterial ||
            !dialColor || !strapColor || !category || !gender || !productFunction || !productCollectionName || !caseShape 
            || !caseMaterial || !caseLength || !caseWidth || !caseThikeness || !productWarrantyPeriod || 
            !productWarrantyDetails) {
            return res.status(400).json({ status: false, message: 'All fields are required' });
        }
        const addProduct = new productModels({
            productImages,
            productName,       
            productPrice,
            brandName,
            glassMaterial,
            strapMaterial,
            dialColor,
            strapColor,
            category,
            gender,
            productFunction,
            productCollectionName,
            caseShape,
            caseMaterial,
            caseLength,
            caseWidth,
            caseThikeness,
            productWarrantyPeriod,
            productDescription,
            productWarrantyDetails
        });

        await addProduct.save();
        res.status(200).json({
            status: true,
            message: 'Product added successfully',
            data: addProduct,
        });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
};

// get product data 

const getProductController = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const sortBy = req.query.sortBy || 'createdAt';
        const sortOn = req.query.sortOn === 'asc' ? 1 : -1;

        const rawSearch = req.query.searchProduct;
        const searchProduct = (rawSearch && rawSearch !== 'null') ? rawSearch.trim() : '';

        let filterQuery = {};

        if (searchProduct != null) {
            const searchRegex = new RegExp(searchProduct, 'i');
            filterQuery = {
                $or: [
                    { productName: { $regex: searchRegex } },
                    { brandName: { $regex: searchRegex } },
                    { glassMaterial: { $regex: searchRegex } },
                    { strapMaterial: { $regex: searchRegex } },
                    { dialColor: { $regex: searchRegex } },
                    { strapColor: { $regex: searchRegex } },
                    { category: { $regex: searchRegex } },
                    { gender: { $regex: searchRegex } },
                    { productFunction: { $regex: searchRegex } },
                    { productCollectionName: { $regex: searchRegex } },
                    { caseShape: { $regex: searchRegex } },
                    { caseMaterial: { $regex: searchRegex } },
                    { warrantyPeriod: { $regex: searchRegex } },
                    { strapMaterial: { $regex: searchRegex } },
                    { strapColor: { $regex: searchRegex } },
                ],
            };
        }

        const validPage = Math.max(page, 1);
        const validLimit = Math.max(limit, 1);
        const sortOption = {};
        sortOption[sortBy] = sortOn;

        const getProductData = await productModels.paginate(filterQuery, {
            page: validPage,
            limit: validLimit,
            sort: sortOption
        });
        const {
            docs,
            totalDocs,
            limit: dataLimit,
            totalPages,
            page: currentPage,
            pagingCounter,
            hasPrevPage,
            hasNextPage,
            prevPage,
            nextPage
        } = getProductData;
        res.status(200).json({
            status: true,
            message: 'Product data get successfully',
            data: {
                productData: docs,
                totalDocs,
                limit: dataLimit,
                totalPages,
                page: currentPage,
                pagingCounter,
                hasPrevPage,
                hasNextPage,
                prevPage,
                nextPage
            }
        });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message })
    }
}

const getProductByIdController = async (req, res) => {
    try {
        const { productId } = req.params
        if (!productId) return res.status(404).json({ status: false, message: 'Id not found' });
        const getProductData = await productModels.findById(productId)
        res.status(200).json({
            status: true,
            message: 'Product data get successfully',
            data: getProductData
        })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// updated product data

const updateProductController = async (req, res) => {
    try {
        const { productId } = req.params;
        const {
            imageUrl,
            imageName,
            productName,
            productPrice,
            brandName,
            glassMaterial,
            strapMaterial,
            dialColor,
            strapColor,
            category,
            gender,
            productFunction,
            productCollectionName,
            caseShape,
            caseMaterial,
            caseLength,
            caseWidth,
            caseThikeness,
            productWarrantyPeriod,
            productDescription,
            productWarrantyDetails
        } = req.body;

        const existingProduct = await productModels.findById(productId);
        if (!existingProduct) {
            return res.status(404).json({ status: false, message: 'Product not found' });
        }

        const updatedData = {
            imageUrl: imageUrl || existingProduct.imageUrl,
            imageName: imageName || existingProduct.imageName,
            productName: productName || existingProduct.productName,
            productPrice: productPrice || existingProduct.productPrice,
            brandName: brandName || existingProduct.brandName,
            glassMaterial: glassMaterial || existingProduct.glassMaterial,
            strapMaterial: strapMaterial || existingProduct.strapMaterial,
            dialColor: dialColor || existingProduct.dialColor,
            strapColor: strapColor || existingProduct.strapColor,
            category: category || existingProduct.category,
            gender: gender || existingProduct.gender,
            productFunction: productFunction || existingProduct.productFunction,
            productCollectionName: productCollectionName || existingProduct.productCollectionName,
            caseShape: caseShape || existingProduct.caseShape,
            caseMaterial: caseMaterial || existingProduct.caseMaterial,
            caseLength: caseLength || existingProduct.caseLength,
            caseWidth: caseWidth || existingProduct.caseWidth,
            caseThikeness: caseThikeness || existingProduct.caseThikeness,
            productWarrantyPeriod: productWarrantyPeriod || existingProduct.productWarrantyPeriod,
            productDescription: productDescription || existingProduct.productDescription,
            productWarrantyDetails: productWarrantyDetails || existingProduct.productWarrantyDetails,
        };

        const updatedProduct = await productModels.findByIdAndUpdate(productId, updatedData);
        res.status(200).json({
            status: true,
            message: 'Product updated successfully',
            data: updatedProduct
        });
    } catch (error) {
        res.status(500).json({ status: false, message: 'Server error' });
    }
}

const deleteProductController = async (req, res) => {    
  try {
    const { productId } = req.body;

    if (!Array.isArray(productId) || productId.length === 0) {
      return res.status(400).json({
        status: false,
        message: 'No product IDs provided for deletion',
      });
    }
    const products = await productModels.find({ _id: { $in: productId } });
    const cartProducts = await cartModels.find({ _id: { $in: productId } });
    const wishLisProduct = await wishListModels.find({ _id: { $in: productId } });

    if (products.length === 0) {
      return res.status(404).json({
        status: false,
        message: 'No matching products found',
      });
    }
    for (const product of products) {
      if (product.imageUrl) {
        const imagePath = path.join(__dirname, '..', product.imageUrl.replace('http://localhost:3000/', ''));
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.warn('Image could not be deleted or not found:', imagePath);
          }
        });
      }
    }

    for (const product of cartProducts) {
      if (product.imageUrl) {
        const imagePath = path.join(__dirname, '..', product.imageUrl.replace('http://localhost:3000/', ''));
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.warn('Image could not be deleted or not found:', imagePath);
          }
        });
      }
    }

        for (const product of wishLisProduct) {
      if (product.imageUrl) {
        const imagePath = path.join(__dirname, '..', product.imageUrl.replace('http://localhost:3000/', ''));
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.warn('Image could not be deleted or not found:', imagePath);
          }
        });
      }
    }


    // Delete the products from the DB
    await productModels.deleteMany({ _id: { $in: productId } });
    await cartModels.deleteMany({ productId: { $in: productId } });
    await wishListModels.deleteMany({ productId: { $in: productId } });

    res.status(200).json({
      status: true,
      message: 'Selected products deleted successfully',
    });
  } catch (error) {
    console.error('Delete Products Error:', error);
    res.status(500).json({ status: false, message: error.message });
  }
};


module.exports = {
    addProductController,
    getProductController,
    getProductByIdController,
    updateProductController,
    deleteProductController
}