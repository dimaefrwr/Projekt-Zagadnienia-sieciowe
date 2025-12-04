require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  
  db: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: process.env.DB_STORAGE || './database.sqlite',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  
  nbp: {
    apiUrl: process.env.NBP_API_URL || 'https://api.nbp.pl/api',
    cacheTtl: parseInt(process.env.NBP_CACHE_TTL) || 3600,
  },
  
  cors: {
    allowedOrigins: process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(',')
      : ['http://localhost:8081', 'http://localhost:19000'],
  },
  
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  },
  
  exchange: {
    spreadPercentage: parseFloat(process.env.SPREAD_PERCENTAGE) || 1.5,
    minTransactionPLN: parseFloat(process.env.MIN_TRANSACTION_PLN) || 10,
    maxTransactionPLN: parseFloat(process.env.MAX_TRANSACTION_PLN) || 100000,
    maxDepositPLN: parseFloat(process.env.MAX_DEPOSIT_PLN) || 50000,
  },
};