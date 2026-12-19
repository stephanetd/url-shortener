import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { Url } from './models/url.model.js';

const PORT = Number(process.env.PORT ?? 3000);

async function start(): Promise<void> {
  await connectDatabase();

  await Url.init();
  console.log('URL model initialized');  

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });

  server.on('error', (error) => {
    console.error('HTTP server error:', error.name);
    process.exit(1);
  });

  function shutdown(): void {
    console.log('Shutting down server');

    setTimeout(() => process.exit(1), 10000).unref();

    server.close(async () => {
      try {
        await disconnectDatabase();
        process.exit(0);
      } catch {
        process.exit(1);
      }
    });
  }

  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}

start().catch((error: unknown) => {
  console.error(
    'Server startup failed\n',
    error instanceof Error ? error.message : 'Unknown error'
  );

  process.exit(1);
});