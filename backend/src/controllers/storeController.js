import externalAPI from '../services/externalAPI.js';


export async function getStores(req, res, next) {
    try {
        const stores = await externalAPI.getStoreLocations();

        res.json({
            success: true,
            data: stores
        });
    } catch (error) {
        next(error);
    }
}


export async function getNearestStore(req, res, next) {
    try {
        const { lat, lng } = req.query;

        if (!lat || !lng) {
            return res.status(400).json({
                success: false,
                message: 'Latitude and longitude are required'
            });
        }

        const stores = await externalAPI.getNearestStore(
            parseFloat(lat),
            parseFloat(lng)
        );

        res.json({
            success: true,
            data: stores
        });
    } catch (error) {
        next(error);
    }
}

export default {
    getStores,
    getNearestStore
};
