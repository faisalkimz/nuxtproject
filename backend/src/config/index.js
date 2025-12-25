import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  cacheTTL: parseInt(process.env.API_CACHE_TTL) || 3600,
  externalAPIs: {
    dummyJSON: 'https://dummyjson.com',
    fakeStore: 'https://fakestoreapi.com',
    restCountries: 'https://restcountries.com/v3.1'
  }
};
