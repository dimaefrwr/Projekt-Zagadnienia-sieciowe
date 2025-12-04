const express = require('express');
const cors = require('cors');
const config = require('./src/config/config');
const routes = require('./src/routes');
const { handleError, notFound } = require('./src/middleware/errorMiddleware');
const { sequelize } = require('./src/models');
const logger = require('./src/utils/logger');

const app = express();

// Middleware
app.use(cors({
  origin: config.cors.allowedOrigins,
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.http(req, res, duration);
  });
  
  next();
});

// Routes
app.use('/api', routes);

// 404 handler
app.use(notFound);

// Error handler
app.use(handleError);

// Database connection and server start
const PORT = config.port;

sequelize.sync({ alter: false })
  .then(() => {
    logger.info('Database connected successfully');
    
    app.listen(PORT, '0.0.0.0', () => {
       logger.info(`Server running on http://0.0.0.0:${PORT}`);
  logger.info(`Server accessible at http://192.168.0.104:${PORT}`);
  logger.info(`Environment: ${config.nodeEnv}`);
    });
  })
  .catch((error) => {
    logger.error('Unable to connect to database:', error);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  sequelize.close();
  process.exit(0);
});

module.exports = app;