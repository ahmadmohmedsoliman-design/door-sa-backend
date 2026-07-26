const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const morgan = require('morgan');
const helmet = require('helmet');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/docs/swagger');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(cookieParser());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set security headers
app.use(helmet());

// Prevent XSS attacks
app.use(xss());

// Sanitize data
app.use(mongoSanitize());

// Prevent http param pollution
app.use(hpp());

// Enable CORS
app.use(cors());

// Compression
app.use(compression());

// Set static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Route files
const auth = require('./src/routes/auth');
const users = require('./src/routes/users');
const companies = require('./src/routes/companies');
const categories = require('./src/routes/categories');
const products = require('./src/routes/products');
const services = require('./src/routes/services');
const projects = require('./src/routes/projects');
const tenders = require('./src/routes/tenders');
const jobs = require('./src/routes/jobs');
const messages = require('./src/routes/messages');
const notifications = require('./src/routes/notifications');
const reviews = require('./src/routes/reviews');
const favorites = require('./src/routes/favorites');

// Mount routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/users', users);
app.use('/api/v1/companies', companies);
app.use('/api/v1/categories', categories);
app.use('/api/v1/products', products);
app.use('/api/v1/services', services);
app.use('/api/v1/projects', projects);
app.use('/api/v1/tenders', tenders);
app.use('/api/v1/jobs', jobs);
app.use('/api/v1/messages', messages);
app.use('/api/v1/notifications', notifications);
app.use('/api/v1/reviews', reviews);
app.use('/api/v1/favorites', favorites);

// Home route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Door-SA API v1',
    docs: '/api-docs'
  });
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});
