// This file contains example requests for testing the API
// You can use these examples with your HTTP client

export const API_EXAMPLES = {
  baseUrl: 'http://localhost:5000/api',

  // Authentication Examples
  auth: {
    register: {
      method: 'POST',
      url: '/auth/register',
      body: {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'user' // or 'admin'
      }
    },
    login: {
      method: 'POST',
      url: '/auth/login',
      body: {
        email: 'john@example.com',
        password: 'password123'
      }
    },
    getProfile: {
      method: 'GET',
      url: '/auth/profile',
      headers: {
        Authorization: 'Bearer <YOUR_TOKEN>'
      }
    }
  },

  // Product Examples
  products: {
    getAll: {
      method: 'GET',
      url: '/products?page=1&limit=10&category=Electronics&search=laptop'
    },
    getById: {
      method: 'GET',
      url: '/products/:productId'
    },
    create: {
      method: 'POST',
      url: '/products',
      headers: {
        Authorization: 'Bearer <ADMIN_TOKEN>'
      },
      body: {
        name: 'MacBook Pro',
        description: '16-inch, M3 chip, 32GB RAM',
        price: 2499.99,
        category: 'Electronics',
        stock: 25,
        images: ['macbook1.jpg', 'macbook2.jpg']
      }
    },
    update: {
      method: 'PUT',
      url: '/products/:productId',
      headers: {
        Authorization: 'Bearer <ADMIN_TOKEN>'
      },
      body: {
        price: 2299.99,
        stock: 30
      }
    },
    delete: {
      method: 'DELETE',
      url: '/products/:productId',
      headers: {
        Authorization: 'Bearer <ADMIN_TOKEN>'
      }
    }
  },

  // Cart Examples
  cart: {
    get: {
      method: 'GET',
      url: '/cart',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    },
    addItem: {
      method: 'POST',
      url: '/cart/add',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      },
      body: {
        productId: '507f1f77bcf86cd799439011',
        quantity: 2
      }
    },
    updateItem: {
      method: 'PUT',
      url: '/cart/update',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      },
      body: {
        productId: '507f1f77bcf86cd799439011',
        quantity: 5
      }
    },
    removeItem: {
      method: 'DELETE',
      url: '/cart/remove/:productId',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    },
    clear: {
      method: 'DELETE',
      url: '/cart/clear',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    }
  },

  // Order Examples
  orders: {
    create: {
      method: 'POST',
      url: '/orders',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      },
      body: {
        shippingAddress: {
          address: '123 Main Street',
          city: 'New York',
          postalCode: '10001',
          country: 'USA'
        },
        paymentMethod: 'Credit Card'
      }
    },
    getUserOrders: {
      method: 'GET',
      url: '/orders',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    },
    getById: {
      method: 'GET',
      url: '/orders/:orderId',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    },
    getInvoice: {
      method: 'GET',
      url: '/orders/:orderId/invoice',
      headers: {
        Authorization: 'Bearer <USER_TOKEN>'
      }
    },
    getAllOrders: {
      method: 'GET',
      url: '/orders/admin/all?page=1&limit=10&status=pending',
      headers: {
        Authorization: 'Bearer <ADMIN_TOKEN>'
      }
    },
    updateStatus: {
      method: 'PUT',
      url: '/orders/:orderId/status',
      headers: {
        Authorization: 'Bearer <ADMIN_TOKEN>'
      },
      body: {
        status: 'processing' // pending, processing, shipped, delivered, cancelled
      }
    }
  }
};

// Sample workflow
export const SAMPLE_WORKFLOW = `
COMPLETE E-COMMERCE WORKFLOW
============================

1. ADMIN SETUP
--------------
a) Register Admin
   POST /api/auth/register
   Body: { "name": "Admin", "email": "admin@example.com", "password": "admin123", "role": "admin" }

b) Login Admin (save the token)
   POST /api/auth/login
   Body: { "email": "admin@example.com", "password": "admin123" }

c) Create Products
   POST /api/products
   Headers: { "Authorization": "Bearer <ADMIN_TOKEN>" }
   Body: { "name": "iPhone 15", "description": "Latest iPhone", "price": 999, "category": "Electronics", "stock": 100 }

2. USER SHOPPING
----------------
a) Register User
   POST /api/auth/register
   Body: { "name": "John Doe", "email": "john@example.com", "password": "password123" }

b) Login User (save the token)
   POST /api/auth/login
   Body: { "email": "john@example.com", "password": "password123" }

c) Browse Products
   GET /api/products

d) View Product Details
   GET /api/products/<productId>

e) Add to Cart
   POST /api/cart/add
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }
   Body: { "productId": "<productId>", "quantity": 2 }

f) View Cart
   GET /api/cart
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }

g) Update Cart Item
   PUT /api/cart/update
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }
   Body: { "productId": "<productId>", "quantity": 3 }

h) Checkout
   POST /api/orders
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }
   Body: {
     "shippingAddress": {
       "address": "123 Main St",
       "city": "New York",
       "postalCode": "10001",
       "country": "USA"
     },
     "paymentMethod": "Credit Card"
   }

i) View Orders
   GET /api/orders
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }

j) Get Invoice
   GET /api/orders/<orderId>/invoice
   Headers: { "Authorization": "Bearer <USER_TOKEN>" }

3. ORDER MANAGEMENT (ADMIN)
---------------------------
a) View All Orders
   GET /api/orders/admin/all
   Headers: { "Authorization": "Bearer <ADMIN_TOKEN>" }

b) Update Order Status
   PUT /api/orders/<orderId>/status
   Headers: { "Authorization": "Bearer <ADMIN_TOKEN>" }
   Body: { "status": "processing" }

c) Update to Shipped
   PUT /api/orders/<orderId>/status
   Headers: { "Authorization": "Bearer <ADMIN_TOKEN>" }
   Body: { "status": "shipped" }

d) Mark as Delivered
   PUT /api/orders/<orderId>/status
   Headers: { "Authorization": "Bearer <ADMIN_TOKEN>" }
   Body: { "status": "delivered" }
`;

console.log('API Examples loaded. Use API_EXAMPLES object for reference.');
console.log('Check SAMPLE_WORKFLOW for complete usage flow.');
