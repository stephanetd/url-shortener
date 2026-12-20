import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';
import mongoose from 'mongoose';
import urlRouter from './route/url.route.js';

const app = express();

app.disable('x-powered-by');

app.use(express.json({ limit: '10KB' }));

/** API endpoints */
app.get('/health', (_req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json ({
        status: isConnected ? 'ok' : 'unavailable',
        database: isConnected ? 'connected' : 'disconnected',
    });
});

app.use('/api/urls', urlRouter);

/** Middleware for handling errors */
app.use(errorHandler);

export default app;