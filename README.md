# Task 4 Backend - Final Year Project

A complete Node.js backend application built with Express.js and MySQL for a final year project. This backend provides RESTful APIs for user management, product catalog, categories, and order processing.

## 🚀 Features

- **RESTful API Design** - Clean and intuitive API endpoints
- **MySQL Database** - Robust relational database with proper relationships
- **User Management** - Registration, login, and user CRUD operations
- **Product Catalog** - Complete product management with categories
- **Order Processing** - Full order lifecycle management
- **Input Validation** - Comprehensive validation using Joi
- **Error Handling** - Centralized error handling with proper HTTP status codes
- **Security** - Helmet, CORS, rate limiting, and password hashing
- **Sample Data** - Built-in test data for easy development and testing
- **API Documentation** - Built-in documentation endpoints

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14.0.0 or higher)
- **MySQL** (v5.7 or higher)
- **npm** or **yarn** package manager

## 🛠️ Installation & Setup

### 1. Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd task4-backend

# Or extract the downloaded files to your project directory
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

1. **Create MySQL Database:**
   ```sql
   CREATE DATABASE task4_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **Import Database Schema:**
   ```bash
   mysql -u your_username -p task4_database < models/database.sql
   ```

### 4. Environment Configuration

1. **Copy the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit the `.env` file with your database credentials:**
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=your_database_username
   DB_PASSWORD=your_database_password
   DB_NAME=task4_database

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here

   # Other settings (optional to modify)
   PORT=3000
   NODE_ENV=development
   ```

### 5. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Health Check
```
GET /health
```

### API Documentation
```
GET /api/docs
```

### Test Endpoints
```
GET /api/test
```

## 🔗 API Endpoints

### Users
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `POST /api/users` - Create user (admin)
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - Get all products (paginated, filterable)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/featured` - Get featured products
- `GET /api/products/low-stock` - Get low stock products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `PATCH /api/products/:id/stock` - Update product stock
- `DELETE /api/products/:id` - Delete product

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Orders
- `GET /api/orders` - Get all orders (paginated)
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id/status` - Update order status

## 🧪 Testing the API

### 1. Using Built-in Test Routes

The application includes special test routes for easy API validation:

```bash
# Get test information
GET http://localhost:3000/api/test

# Insert sample data
POST http://localhost:3000/api/test/sample-data

# Check database status
GET http://localhost:3000/api/test/database

# Test user creation
POST http://localhost:3000/api/test/users

# Test product creation
POST http://localhost:3000/api/test/products
```

### 2. Sample Login Credentials

After inserting sample data, you can use these credentials:

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

### 3. Using Postman

1. Import the API endpoints into Postman
2. Set the base URL to `http://localhost:3000`
3. Use the sample data endpoints to populate the database
4. Test the various CRUD operations

## 📁 Project Structure

```
task4-backend/
├── config/
│   ├── config.js          # Environment configuration
│   └── database.js        # Database connection
├── controllers/
│   ├── userController.js  # User business logic
│   └── productController.js # Product business logic
├── middleware/
│   ├── errorHandler.js    # Error handling middleware
│   └── logger.js          # Request logging
├── models/
│   ├── database.sql       # Database schema
│   ├── User.js           # User model
│   └── Product.js        # Product model
├── routes/
│   ├── userRoutes.js     # User API routes
│   ├── productRoutes.js  # Product API routes
│   ├── categoryRoutes.js # Category API routes
│   ├── orderRoutes.js    # Order API routes
│   └── testRoutes.js     # Test API routes
├── utils/
│   ├── validation.js     # Input validation schemas
│   └── sampleData.js     # Sample data generator
├── .env                  # Environment variables
├── .env.example          # Environment template
├── package.json          # Dependencies and scripts
├── server.js            # Main application file
└── README.md            # This file
```

## 🔒 Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Prevents abuse
- **Input Validation** - Joi validation schemas
- **Password Hashing** - bcryptjs for secure passwords
- **JWT Authentication** - JSON Web Tokens for auth
- **SQL Injection Prevention** - Parameterized queries

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Validation Errors** - 400 Bad Request
- **Authentication Errors** - 401 Unauthorized
- **Authorization Errors** - 403 Forbidden
- **Not Found Errors** - 404 Not Found
- **Conflict Errors** - 409 Conflict
- **Server Errors** - 500 Internal Server Error

## 📊 Database Schema

The application uses the following main tables:

- **users** - User accounts and authentication
- **categories** - Product categories with hierarchy
- **products** - Product catalog with inventory
- **orders** - Order management
- **order_items** - Order line items

## 🔧 Development

### Available Scripts

```bash
npm start       # Start production server
npm run dev     # Start development server with nodemon
```

### Environment Variables

See `.env.example` for all available configuration options.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check your MySQL server is running
   - Verify database credentials in `.env`
   - Ensure database exists

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Kill the process using the port

3. **Missing Dependencies**
   - Run `npm install` to install all dependencies

4. **Sample Data Issues**
   - Use `/api/test/sample-data` endpoints to manage test data
   - Check database permissions

### Getting Help

- Check the API documentation at `/api/docs`
- Use test endpoints at `/api/test`
- Review error messages in the console
- Check the database logs

---

**Happy Coding! 🚀**
