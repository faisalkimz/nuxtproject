import axios from 'axios';
import NodeCache from 'node-cache';
import config from '../config/index.js';


const cache = new NodeCache({ stdTTL: config.cacheTTL });


async function fetchWithCache(url, cacheKey) {

    const cachedData = cache.get(cacheKey);
    if (cachedData) {
        console.log(`Cache hit for: ${cacheKey}`);
        return cachedData;
    }


    try {
        const response = await axios.get(url);
        cache.set(cacheKey, response.data);
        console.log(`Cache miss, fetched: ${cacheKey}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching ${url}:`, error.message);
        throw error;
    }
}


export async function getAllProducts(limit = 100) {
    const url = `${config.externalAPIs.dummyJSON}/products?limit=${limit}`;
    return fetchWithCache(url, `products_all_${limit}`);
}


export async function getProductById(id) {
    const url = `${config.externalAPIs.dummyJSON}/products/${id}`;
    return fetchWithCache(url, `product_${id}`);
}


export async function getProductsByCategory(category) {
    const url = `${config.externalAPIs.dummyJSON}/products/category/${category}`;
    return fetchWithCache(url, `products_category_${category}`);
}


export async function getCategories() {
    const url = `${config.externalAPIs.dummyJSON}/products/categories`;
    return fetchWithCache(url, 'categories_all');
}


export async function searchProducts(query) {
    const url = `${config.externalAPIs.dummyJSON}/products/search?q=${query}`;
    return fetchWithCache(url, `search_${query}`);
}


export async function getStoreLocations() {
    const cacheKey = 'store_locations';
    const cachedData = cache.get(cacheKey);
    if (cachedData) return cachedData;


    const stores = [
        {
            id: 1,
            name: 'LuxeCart Downtown',
            address: '123 Main Street, New York, NY 10001',
            coordinates: { lat: 40.7589, lng: -73.9851 },
            phone: '+1 (555) 123-4567',
            hours: 'Mon-Sat: 9AM-9PM, Sun: 10AM-6PM',
            rating: 4.8
        },
        {
            id: 2,
            name: 'LuxeCart Brooklyn',
            address: '456 Bedford Ave, Brooklyn, NY 11249',
            coordinates: { lat: 40.7081, lng: -73.9571 },
            phone: '+1 (555) 234-5678',
            hours: 'Mon-Sat: 9AM-9PM, Sun: 10AM-6PM',
            rating: 4.6
        },
        {
            id: 3,
            name: 'LuxeCart Queens',
            address: '789 Queens Blvd, Queens, NY 11373',
            coordinates: { lat: 40.7282, lng: -73.8781 },
            phone: '+1 (555) 345-6789',
            hours: 'Mon-Sat: 9AM-9PM, Sun: 10AM-6PM',
            rating: 4.7
        },
        {
            id: 4,
            name: 'LuxeCart Los Angeles',
            address: '321 Sunset Blvd, Los Angeles, CA 90028',
            coordinates: { lat: 34.0928, lng: -118.3287 },
            phone: '+1 (555) 456-7890',
            hours: 'Mon-Sat: 9AM-10PM, Sun: 10AM-8PM',
            rating: 4.9
        },
        {
            id: 5,
            name: 'LuxeCart San Francisco',
            address: '654 Market Street, San Francisco, CA 94102',
            coordinates: { lat: 37.7749, lng: -122.4194 },
            phone: '+1 (555) 567-8901',
            hours: 'Mon-Sat: 9AM-9PM, Sun: 10AM-6PM',
            rating: 4.5
        }
    ];

    cache.set(cacheKey, stores);
    return stores;
}


export async function getNearestStore(lat, lng) {
    const stores = await getStoreLocations();


    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    const storesWithDistance = stores.map(store => ({
        ...store,
        distance: calculateDistance(lat, lng, store.coordinates.lat, store.coordinates.lng)
    }));

    return storesWithDistance.sort((a, b) => a.distance - b.distance);
}

export default {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getCategories,
    searchProducts,
    getStoreLocations,
    getNearestStore
};
