import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.disable('x-powered-by');

app.use(express.json({ limit: '10KB' }));

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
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