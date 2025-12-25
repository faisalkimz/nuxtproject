import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import config from './src/config/index.js';
import productRoutes from './src/routes/products.js';
import storeRoutes from './src/routes/stores.js';
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js';

const app = express();


app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'LuxeCart API is running',
        timestamp: new Date().toISOString()
    });
});


app.use('/api/products', productRoutes);
app.use('/api/stores', storeRoutes);


app.use(notFoundHandler);
app.use(errorHandler);


const PORT = config.port;
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════╗
  ║   🛍️  LuxeCart API Server Running    ║
  ╠═══════════════════════════════════════╣
  ║   Port: ${PORT}                         ║
  ║   Environment: ${config.nodeEnv}      ║
  ║   URL: http://localhost:${PORT}       ║
  ╚═══════════════════════════════════════╝
  `);
});

export default app;
