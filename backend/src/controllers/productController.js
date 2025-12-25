import externalAPI from '../services/externalAPI.js';


export async function getProducts(req, res, next) {
    try {
        const { limit = 100, category } = req.query;

        let data;
        if (category) {
            data = await externalAPI.getProductsByCategory(category);
        } else {
            data = await externalAPI.getAllProducts(limit);
        }

        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
}


export async function getProduct(req, res, next) {
    try {
        const { id } = req.params;
        const data = await externalAPI.getProductById(id);

        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
}


export async function searchProducts(req, res, next) {
    try {
        const { q } = req.query;

        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const data = await externalAPI.searchProducts(q);

        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
}


export async function getCategories(req, res, next) {
    try {
        const data = await externalAPI.getCategories();

        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
}

export default {
    getProducts,
    getProduct,
    searchProducts,
    getCategories
};
