# E-Commerce Backend API

A complete e-commerce backend built with Express.js, TypeScript, and MongoDB.

## Features

- ✅ User authentication (Register/Login)
- ✅ Admin & User roles
- ✅ Product management (CRUD operations)
- ✅ Shopping cart functionality
- ✅ Order processing & checkout
- ✅ Invoice generation
- ✅ REST API architecture
- ✅ TypeScript for type safety
- ✅ Input validation
- ✅ JWT authentication

## Project Structure

```
backed/
├── src/
│   ├── config/
│   │   └── database.ts          # Database configuration
│   ├── controllers/
│   │   ├── authController.ts    # Authentication logic
│   │   ├── productController.ts # Product management
│   │   ├── cartController.ts    # Cart operations
│   │   └── orderController.ts   # Order processing
│   ├── middleware/
│   │   ├── auth.ts              # Authentication & authorization
│   │   ├── errorHandler.ts      # Error handling
│   │   └── validator.ts         # Input validation
│   ├── models/
│   │   ├── User.ts              # User schema
│   │   ├── Product.ts           # Product schema
│   │   ├── Cart.ts              # Cart schema
│   │   └── Order.ts             # Order schema
│   ├── routes/
│   │   ├── authRoutes.ts        # Auth endpoints
│   │   ├── productRoutes.ts     # Product endpoints
│   │   ├── cartRoutes.ts        # Cart endpoints
│   │   └── orderRoutes.ts       # Order endpoints
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   └── server.ts                # Main server file
├── .env                          # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── nodemon.json
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

3. Make sure MongoDB is running on your system.

## Running the Application

### Development mode (with hot reload):
```bash
npm run dev
```

### Build the project:
```bash
npm run build
```

### Production mode:
```bash
npm start
```

## API Endpoints

### Authentication APIs

#### 1. Register User
- **URL:** `POST /api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "userId",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt-token"
  }
}
```

#### 2. Login
- **URL:** `POST /api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### 3. Get Profile (Protected)
- **URL:** `GET /api/auth/profile`
- **Headers:** `Authorization: Bearer <token>`

---

### Product APIs

#### 1. Get All Products (Public)
- **URL:** `GET /api/products`
- **Query Parameters:**
  - `category` - Filter by category
  - `minPrice` - Minimum price
  - `maxPrice` - Maximum price
  - `search` - Search in name/description
  - `page` - Page number (default: 1)
  - `limit` - Items per page (default: 10)

#### 2. Get Product by ID (Public)
- **URL:** `GET /api/products/:id`

#### 3. Create Product (Admin Only)
- **URL:** `POST /api/products`
- **Headers:** `Authorization: Bearer <admin-token>`
- **Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "stock": 50,
  "images": ["image1.jpg", "image2.jpg"]
}
```

#### 4. Update Product (Admin Only)
- **URL:** `PUT /api/products/:id`
- **Headers:** `Authorization: Bearer <admin-token>`
- **Body:** (All fields optional)
```json
{
  "name": "Updated Name",
  "price": 89.99,
  "stock": 45
}
```

#### 5. Delete Product (Admin Only)
- **URL:** `DELETE /api/products/:id`
- **Headers:** `Authorization: Bearer <admin-token>`

---

### Cart APIs (All Protected)

#### 1. Get Cart
- **URL:** `GET /api/cart`
- **Headers:** `Authorization: Bearer <token>`

#### 2. Add to Cart
- **URL:** `POST /api/cart/add`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "productId": "product-id",
  "quantity": 2
}
```

#### 3. Update Cart Item
- **URL:** `PUT /api/cart/update`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "productId": "product-id",
  "quantity": 5
}
```

#### 4. Remove from Cart
- **URL:** `DELETE /api/cart/remove/:productId`
- **Headers:** `Authorization: Bearer <token>`

#### 5. Clear Cart
- **URL:** `DELETE /api/cart/clear`
- **Headers:** `Authorization: Bearer <token>`

---

### Order APIs (All Protected)

#### 1. Create Order (Checkout)
- **URL:** `POST /api/orders`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "shippingAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Credit Card"
}
```

#### 2. Get User's Orders
- **URL:** `GET /api/orders`
- **Headers:** `Authorization: Bearer <token>`

#### 3. Get Order by ID
- **URL:** `GET /api/orders/:id`
- **Headers:** `Authorization: Bearer <token>`

#### 4. Get Invoice
- **URL:** `GET /api/orders/:id/invoice`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
```json
{
  "success": true,
  "data": {
    "invoiceNumber": "INV-1234567890-abc123",
    "orderDate": "2025-11-13T10:00:00Z",
    "orderStatus": "pending",
    "items": [
      {
        "name": "Product Name",
        "quantity": 2,
        "price": 99.99,
        "subtotal": 199.98
      }
    ],
    "shippingAddress": {
      "address": "123 Main St",
      "city": "New York",
      "postalCode": "10001",
      "country": "USA"
    },
    "paymentMethod": "Credit Card",
    "subtotal": 199.98,
    "tax": 19.998,
    "total": 219.978
  }
}
```

#### 5. Get All Orders (Admin Only)
- **URL:** `GET /api/orders/admin/all`
- **Headers:** `Authorization: Bearer <admin-token>`
- **Query Parameters:**
  - `status` - Filter by order status
  - `page` - Page number
  - `limit` - Items per page

#### 6. Update Order Status (Admin Only)
- **URL:** `PUT /api/orders/:id/status`
- **Headers:** `Authorization: Bearer <admin-token>`
- **Body:**
```json
{
  "status": "processing"
}
```
- **Valid statuses:** `pending`, `processing`, `shipped`, `delivered`, `cancelled`

---

## Usage Flow

### For Customers:

1. **Register/Login** → Get JWT token
2. **Browse Products** → GET /api/products
3. **View Product Details** → GET /api/products/:id
4. **Add to Cart** → POST /api/cart/add
5. **View Cart** → GET /api/cart
6. **Update Quantities** → PUT /api/cart/update
7. **Checkout** → POST /api/orders
8. **View Order** → GET /api/orders/:id
9. **Download Invoice** → GET /api/orders/:id/invoice

### For Admin:

1. **Login as Admin** → POST /api/auth/login
2. **Create Products** → POST /api/products
3. **Update Products** → PUT /api/products/:id
4. **Delete Products** → DELETE /api/products/:id
5. **View All Orders** → GET /api/orders/admin/all
6. **Update Order Status** → PUT /api/orders/:id/status

---

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": [] // Validation errors (if any)
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control (Admin/User)
- Input validation with express-validator
- Protected routes with middleware

## Database Models

### User
- name, email, password (hashed)
- role (admin/user)
- timestamps

### Product
- name, description, price
- category, stock, images
- createdBy (admin ID)
- timestamps

### Cart
- user (reference)
- items (array of products with quantity)
- totalAmount
- timestamps

### Order
- user (reference)
- orderItems (snapshot of products)
- shippingAddress
- paymentMethod, totalAmount
- orderStatus, invoiceNumber
- timestamps

---

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

## License

ISC
