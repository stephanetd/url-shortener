import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler.js';
import mongoose from 'mongoose';
import urlRouter from './route/url.route.js';
import redirectRouter from './route/redirect.route.js'

const app = express();
const clientOrigin = process.env.CLIENT_ORIGIN;

if (!clientOrigin) {
  throw new Error('CLIENT_ORIGIN is required');
}

app.use(helmet());

app.use('/api/urls', cors({
    origin: [clientOrigin, "http://localhost:5173"],
    methods: ['POST'],
    allowedHeaders: ['Content-type']
    })
);

app.use(express.json({ limit: '10kb' }));

/** API endpoints */
app.get('/healthz', (_req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json ({
        status: isConnected ? 'ok' : 'unavailable',
        database: isConnected ? 'connected' : 'disconnected',
    });
});

app.use('/api/urls', urlRouter);
app.use(redirectRouter);

/** Middleware for handling errors */
app.use(errorHandler);

export default app;