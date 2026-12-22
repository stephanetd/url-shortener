import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler.js';
import mongoose from 'mongoose';
import urlRouter from './route/url.route.js';
import redirectRouter from './route/redirect.route.js'
import { env } from './config/env.js'

const app = express();

app.use(helmet());

app.use('/api/urls', cors({
    origin: [env.CLIENT_ORIGIN],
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