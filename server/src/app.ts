import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';
import mongoose from 'mongoose';

const app = express();

app.disable('x-powered-by');

app.use(express.json({ limit: '10KB' }));

app.get('/health', (_req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json ({
        status: isConnected ? 'ok' : 'unavailable',
        database: isConnected ? 'connected' : 'disconnected',
    });
});

app.use((_req, res) => {
    res.status(404).json({
        error: {
            message: 'Route Not Found', 
        },
    });
});

app.use(errorHandler);

export default app;