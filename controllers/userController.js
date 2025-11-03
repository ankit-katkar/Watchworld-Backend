const productModels = require('../models/sellerProductList');
const wishListModels = require('../models/wishlistProductModel')

const getProductByCategoryController = async (req, res) => {
    try {
        const {
           userId, categoryName, minPrice, maxPrice, sortBy, gender, strapMaterial, glassMaterial,
            brandName, strapColor, dialColor, productFunction, collection, dialShape, warrantyPeriod
        } = req.query;

        const filter = {};

        // Filtering logic
        if (categoryName) filter.category = { $in: categoryName.split(',') };
        if (minPrice) filter.productPrice = { ...filter.productPrice, $gte: Number(minPrice) };
        if (maxPrice) filter.productPrice = { ...filter.productPrice, $lte: Number(maxPrice) };
        if (gender) filter.gender = { $in: gender.split(',') };
        if (strapMaterial) filter.strapMaterial = { $in: strapMaterial.split(',') };
        if (glassMaterial) filter.glassMaterial = { $in: glassMaterial.split(',') };
        if (brandName) filter.brandName = { $in: brandName.split(',') };
        if (strapColor) filter.strapColor = { $in: strapColor.split(',') };
        if (dialColor) filter.dialColor = { $in: dialColor.split(',') };
        if (productFunction) filter.productFunction = { $in: productFunction.split(',') };
        if (collection) filter.productCollectionName = { $in: collection.split(',') };
        if (dialShape) filter.caseShape = { $in: dialShape.split(',') };
        if (warrantyPeriod) filter.productWarrantyPeriod = { $in: warrantyPeriod.split(',') };

        // Sorting logic
        let sort = {};
        if (sortBy === 'low-to-high') sort.productPrice = 1;
        else if (sortBy === 'high-to-low') sort.productPrice = -1;
        else if (sortBy === 'new-arrivals') sort.createdAt = -1;

        const productData = await productModels.find(filter).sort(sort);

        let wishlistProductIds = [];

        if (userId) {
            const wishListItems = await wishListModels.find({ userId });
            wishlistProductIds = wishListItems.map(item => item.productId.toString());
        }
        const updatedProducts = productData.map(product => {
            const isFav = wishlistProductIds.includes(product._id.toString());
            return {
                ...product.toObject(), 
                isFavourite: isFav
            };
        });

        res.status(200).json({
            status: true,
            message: 'Product data fetched successfully',
            data: updatedProducts
        });

    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ status: false, message: err.message });
    }
};


const productDataForFilters = async (req, res) => {
    try {
        const products = await productModels.find({});
        const filterData = {
            genderFilterData: [...new Set(products.map(p => p.gender).filter(Boolean))].map(gender => ({ gender })),
            strapMaterialFilterData: [...new Set(products.map(p => p.strapMaterial).filter(Boolean))].map(strapMaterial => ({ strapMaterial })),
            glassMaterialFilterData: [...new Set(products.map(p => p.glassMaterial).filter(Boolean))].map(glassMaterial => ({ glassMaterial })),
            brandNameFilterData: [...new Set(products.map(p => p.brandName).filter(Boolean))].map(brandName => ({ brandName })),
            strapColorFilterData: [...new Set(products.map(p => p.strapColor).filter(Boolean))].map(strapColor => ({ strapColor })),
            dialColorFilterData: [...new Set(products.map(p => p.dialColor).filter(Boolean))].map(dialColor => ({ dialColor })),
            productFunctionFilterData: [...new Set(products.map(p => p.productFunction).filter(Boolean))].map(productFunction => ({ productFunction })),
            collectionFilterData: [...new Set(products.map(p => p.productCollectionName).filter(Boolean))].map(productCollectionName => ({ productCollectionName })),
            dialShapeFilterData: [...new Set(products.map(p => p.caseShape).filter(Boolean))].map(caseShape => ({ caseShape })),
            warrantyPeriodFilterData: [...new Set(products.map(p => p.productWarrantyPeriod).filter(Boolean))].map(productWarrantyPeriod => ({ productWarrantyPeriod })),
            categoryNameFilterData: [...new Set(products.map(p => p.category).filter(Boolean))].map(category => ({ category })),
        };

        res.status(200).json({ data: filterData });
    } catch (error) {
        console.error('Error fetching gender data:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

module.exports = {
    getProductByCategoryController,
    productDataForFilters
}
