import app from './app.js';

const PORT = Number(process.env.PORT ?? 3000);

// Basic server (Express 5)
const server = app.listen(PORT, '0.0.0.0', (error) => {
  if (error) throw error
  console.log(`Server running on port ${PORT}`)
})

server.on('error', (error) => {
  console.error(error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received')
  server.close(() => {
    console.log('Server closed')
    process.exit(0)
  })
})