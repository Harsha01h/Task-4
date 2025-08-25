# 🚀 Quick Setup Instructions - Task 4 Backend

## ⚡ Fast Track Setup (5 Minutes)

### Step 1: Database Setup
```sql
-- 1. Create database in MySQL
CREATE DATABASE task4_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. Import the schema
-- Run this command in your terminal:
mysql -u your_username -p task4_database < models/database.sql
```

### Step 2: Environment Configuration
```bash
# 1. Copy environment file
cp .env.example .env

# 2. Edit .env with your database credentials
# Change these values in .env:
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=task4_database
```

### Step 3: Install & Run
```bash
# 1. Install dependencies (already done)
npm install

# 2. Start the server
npm run dev
```

### Step 4: Test the API
```bash
# Open your browser and visit:
http://localhost:3000

# Insert sample data:
POST http://localhost:3000/api/test/sample-data

# Test the API:
GET http://localhost:3000/api/test
```

## 🧪 Testing Checklist

### ✅ Basic Tests
- [ ] Server starts without errors
- [ ] Database connection successful
- [ ] Health check works: `GET /health`
- [ ] API docs accessible: `GET /api/docs`

### ✅ Sample Data Tests
- [ ] Insert sample data: `POST /api/test/sample-data`
- [ ] Check database status: `GET /api/test/database`
- [ ] Verify sample data: `GET /api/test/sample-data`

### ✅ API Endpoint Tests
- [ ] Get all users: `GET /api/users`
- [ ] Get all products: `GET /api/products`
- [ ] Get all categories: `GET /api/categories`
- [ ] Get all orders: `GET /api/orders`

### ✅ CRUD Operations Tests
- [ ] Create user: `POST /api/users/register`
- [ ] Login user: `POST /api/users/login`
- [ ] Create product: `POST /api/products`
- [ ] Create category: `POST /api/categories`
- [ ] Create order: `POST /api/orders`

## 🔧 Troubleshooting

### Database Connection Issues
```bash
# Check MySQL is running
mysql -u root -p

# Verify database exists
SHOW DATABASES;

# Check user permissions
SHOW GRANTS FOR 'your_username'@'localhost';
```

### Port Issues
```bash
# If port 3000 is busy, change in .env:
PORT=3001
```

### Sample Data Issues
```bash
# Clear and re-insert sample data:
DELETE http://localhost:3000/api/test/sample-data
POST http://localhost:3000/api/test/sample-data
```

## 📱 Using Postman

1. Import `POSTMAN_COLLECTION.json` into Postman
2. Set base URL variable to `http://localhost:3000`
3. Start with "Insert Sample Data" request
4. Test all endpoints in the collection

## 🎯 Key Features to Demonstrate

### 1. User Management
- Registration with validation
- Login with JWT tokens
- CRUD operations on users

### 2. Product Catalog
- Product listing with pagination
- Search and filtering
- Stock management
- Featured products

### 3. Order Processing
- Create orders with multiple items
- Stock deduction
- Order status tracking

### 4. Data Validation
- Input validation with Joi
- Error handling with proper status codes
- SQL injection prevention

### 5. Security Features
- Password hashing with bcrypt
- JWT authentication
- Rate limiting
- CORS protection
- Security headers with Helmet

## 📊 Sample Login Credentials

After inserting sample data:

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

## 🏆 Project Highlights

✅ **Complete REST API** - All CRUD operations implemented
✅ **MySQL Integration** - Proper database design with relationships
✅ **Input Validation** - Comprehensive validation using Joi
✅ **Error Handling** - Centralized error handling with proper HTTP codes
✅ **Security** - Multiple security layers implemented
✅ **Documentation** - Built-in API documentation
✅ **Testing** - Sample data and test endpoints included
✅ **Best Practices** - Clean code structure and modular design

## 📞 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify database connection
3. Ensure all environment variables are set
4. Use the test endpoints to diagnose issues
5. Check the README.md for detailed documentation

---

**Your Task 4 Backend is ready! 🎉**
