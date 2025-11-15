# Quick Start Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB installed and running locally
- Postman or any API testing tool (optional)

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 3. Configure Environment
The `.env` file is already created with default values. Update if needed:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 4. Start the Server
```bash
# Development mode (with hot reload)
npm run dev

# Or build and run in production mode
npm run build
npm start
```

The server will start on http://localhost:5000

### 5. Test the API

#### Option A: Using Postman
1. Import the `postman_collection.json` file into Postman
2. The collection includes all API endpoints with sample requests
3. Set the `baseUrl` variable to `http://localhost:5000/api`

#### Option B: Using curl

**Health Check:**
```bash
curl http://localhost:5000/
```

**Register a User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"password123\",\"role\":\"user\"}"
```

**Register an Admin:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Admin User\",\"email\":\"admin@example.com\",\"password\":\"admin123\",\"role\":\"admin\"}"
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

Save the token from the login response and use it in subsequent requests.

**Create a Product (Admin):**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d "{\"name\":\"Laptop\",\"description\":\"High-performance laptop\",\"price\":999.99,\"category\":\"Electronics\",\"stock\":50}"
```

**Get All Products:**
```bash
curl http://localhost:5000/api/products
```

**Add to Cart:**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_USER_TOKEN" \
  -d "{\"productId\":\"PRODUCT_ID\",\"quantity\":2}"
```

**Checkout (Create Order):**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_USER_TOKEN" \
  -d "{\"shippingAddress\":{\"address\":\"123 Main St\",\"city\":\"New York\",\"postalCode\":\"10001\",\"country\":\"USA\"},\"paymentMethod\":\"Credit Card\"}"
```

## Complete Workflow Example

### 1. Create an Admin Account
```bash
POST /api/auth/register
Body: {
  "name": "Admin",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```
Save the token as `adminToken`

### 2. Create Products (as Admin)
```bash
POST /api/products
Headers: Authorization: Bearer {adminToken}
Body: {
  "name": "iPhone 15",
  "description": "Latest iPhone",
  "price": 999,
  "category": "Electronics",
  "stock": 100
}
```

### 3. Create a User Account
```bash
POST /api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
Save the token as `userToken`

### 4. Browse Products (as User)
```bash
GET /api/products
```

### 5. Add Products to Cart
```bash
POST /api/cart/add
Headers: Authorization: Bearer {userToken}
Body: {
  "productId": "{productId}",
  "quantity": 2
}
```

### 6. View Cart
```bash
GET /api/cart
Headers: Authorization: Bearer {userToken}
```

### 7. Checkout
```bash
POST /api/orders
Headers: Authorization: Bearer {userToken}
Body: {
  "shippingAddress": {
    "address": "123 Main Street",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Credit Card"
}
```

### 8. Get Invoice
```bash
GET /api/orders/{orderId}/invoice
Headers: Authorization: Bearer {userToken}
```

### 9. Update Order Status (as Admin)
```bash
PUT /api/orders/{orderId}/status
Headers: Authorization: Bearer {adminToken}
Body: {
  "status": "processing"
}
```

## Project Structure Overview

- **Controllers**: Handle business logic
- **Routes**: Define API endpoints
- **Models**: Database schemas
- **Middleware**: Authentication, validation, error handling
- **Types**: TypeScript interfaces

## Common Issues

### MongoDB Connection Error
- Make sure MongoDB is running
- Check the MONGODB_URI in .env file

### Port Already in Use
- Change the PORT in .env file
- Or kill the process using port 5000

### Authentication Errors
- Make sure to include the JWT token in Authorization header
- Token format: `Bearer <token>`

## API Features

✅ User Registration & Login
✅ JWT Authentication
✅ Role-based Access Control (Admin/User)
✅ Product Management (CRUD)
✅ Shopping Cart
✅ Order Processing
✅ Invoice Generation
✅ Input Validation
✅ Error Handling
✅ Pagination
✅ Search & Filter

## Next Steps

- Add payment gateway integration
- Implement email notifications
- Add product reviews and ratings
- Implement wishlist functionality
- Add file upload for product images
- Implement Redis for caching
- Add rate limiting
- Write unit and integration tests

## Support

For more details, refer to the README.md file.
