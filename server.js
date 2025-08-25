/**
 * Main Express.js Server
 * Entry point for the Task 4 Backend Application
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Import configuration and database
const config = require('./config/config');
const { testConnection } = require('./config/database');

// Import middleware
const { errorHandler } = require('./middleware/errorHandler');
const logger = require('./middleware/logger');

// Import routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const testRoutes = require('./routes/testRoutes');

// Create Express application
const app = express();

// Trust proxy for rate limiting (if behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: Math.ceil(config.rateLimit.windowMs / 1000)
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// CORS configuration
app.use(cors({
  origin: config.cors.origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Custom logging middleware
app.use(logger);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.server.nodeEnv,
    version: '1.0.0'
  });
});

// Demo endpoint for testing without database
app.get('/api/demo', (req, res) => {
  res.json({
    success: true,
    message: 'Demo endpoint working!',
    data: {
      serverStatus: 'Running',
      timestamp: new Date().toISOString(),
      features: [
        'Express.js server configured',
        'CORS enabled',
        'Rate limiting active',
        'Security headers applied',
        'Error handling middleware',
        'Request logging',
        'Environment configuration'
      ],
      nextSteps: [
        '1. Set up MySQL database',
        '2. Configure database credentials in .env',
        '3. Set DEMO_MODE=false in .env',
        '4. Restart server to connect to database',
        '5. Use /api/test/sample-data to insert test data'
      ]
    }
  });
});

// API routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/test', testRoutes);

// Root endpoint
app.get('/', (req, res) => {
  const demoMode = process.env.DEMO_MODE === 'true';
  res.json({
    message: 'Welcome to Task 4 Backend API',
    version: '1.0.0',
    status: demoMode ? 'DEMO MODE - Database not connected' : 'Production Ready',
    documentation: '/api/docs',
    health: '/health',
    demoInfo: demoMode ? {
      note: 'Running in demo mode without database',
      setup: 'To connect database: Set DEMO_MODE=false in .env and configure DB credentials',
      testEndpoint: '/api/demo'
    } : null,
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      categories: '/api/categories',
      orders: '/api/orders',
      test: '/api/test',
      demo: demoMode ? '/api/demo' : null
    }
  });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Task 4 Backend API Documentation',
    version: '1.0.0',
    baseUrl: `http://localhost:${config.server.port}`,
    endpoints: {
      users: {
        'GET /api/users': 'Get all users (paginated)',
        'GET /api/users/:id': 'Get user by ID',
        'POST /api/users': 'Create new user',
        'PUT /api/users/:id': 'Update user by ID',
        'DELETE /api/users/:id': 'Delete user by ID',
        'POST /api/users/login': 'User login',
        'POST /api/users/register': 'User registration'
      },
      products: {
        'GET /api/products': 'Get all products (paginated, filterable)',
        'GET /api/products/:id': 'Get product by ID',
        'POST /api/products': 'Create new product',
        'PUT /api/products/:id': 'Update product by ID',
        'DELETE /api/products/:id': 'Delete product by ID',
        'GET /api/products/featured': 'Get featured products',
        'GET /api/products/low-stock': 'Get low stock products'
      },
      categories: {
        'GET /api/categories': 'Get all categories',
        'GET /api/categories/:id': 'Get category by ID',
        'POST /api/categories': 'Create new category',
        'PUT /api/categories/:id': 'Update category by ID',
        'DELETE /api/categories/:id': 'Delete category by ID'
      },
      orders: {
        'GET /api/orders': 'Get all orders (paginated)',
        'GET /api/orders/:id': 'Get order by ID',
        'POST /api/orders': 'Create new order',
        'PUT /api/orders/:id': 'Update order by ID',
        'DELETE /api/orders/:id': 'Cancel order by ID'
      }
    }
  });
});

// Handle 404 for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The requested route ${req.originalUrl} does not exist`,
    availableRoutes: [
      '/',
      '/health',
      '/api/docs',
      '/api/users',
      '/api/products',
      '/api/categories',
      '/api/orders'
    ]
  });
});

// Global error handling middleware (must be last)
app.use(errorHandler);

/**
 * Start the server
 */
const startServer = async () => {
  try {
    // Check if running in demo mode
    const demoMode = process.env.DEMO_MODE === 'true';

    if (!demoMode) {
      // Test database connection
      console.log('🔄 Testing database connection...');
      const dbConnected = await testConnection();

      if (!dbConnected) {
        console.error('❌ Failed to connect to database. Please check your database configuration.');
        process.exit(1);
      }
    } else {
      console.log('🎭 Running in DEMO MODE - Database connection skipped');
      console.log('📝 To use with real database, set DEMO_MODE=false in .env and configure DB credentials');
    }
    
    // Start the server
    const PORT = config.server.port;
    app.listen(PORT, () => {
      console.log('🚀 Server started successfully!');
      console.log(`📍 Server running on: http://localhost:${PORT}`);
      console.log(`🌍 Environment: ${config.server.nodeEnv}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`);
      console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
      console.log('📊 Available endpoints:');
      console.log('   - GET  /api/users');
      console.log('   - GET  /api/products');
      console.log('   - GET  /api/categories');
      console.log('   - GET  /api/orders');
      console.log('\n✅ Server is ready to accept requests!');
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('🚨 Unhandled Promise Rejection:', err.message);
  console.error('💥 Shutting down server...');
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('🚨 Uncaught Exception:', err.message);
  console.error('💥 Shutting down server...');
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🔄 SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

// Start the server
startServer();

module.exports = app;
