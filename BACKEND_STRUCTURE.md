# Backend Structure Explanation

Complete guide to understanding the PharmaCare backend codebase structure, architecture, and API design.

## 📁 Directory Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection & initialization
├── middleware/
│   └── auth.js            # Authentication & authorization middleware
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── products.js        # Product CRUD routes
│   ├── orders.js          # Order management routes
│   ├── categories.js      # Category CRUD routes
│   ├── banners.js         # Banner CRUD routes
│   ├── services.js        # Service CRUD routes
│   ├── admin.js           # Admin dashboard routes
│   └── payment.js         # Payment processing routes
├── scripts/
│   └── seed.js            # Database seeding script
├── uploads/               # File uploads directory (if needed)
├── server.js              # Express server entry point
├── package.json
└── .env                   # Environment variables
```

## 🏗️ Architecture Overview

### Technology Stack

- **Node.js:** Runtime environment
- **Express.js:** Web framework
- **MongoDB:** Database (native driver, no Mongoose)
- **JWT:** Authentication tokens
- **bcryptjs:** Password hashing

### Architecture Pattern

**MVC-like Structure:**
- **Routes:** Define endpoints (`routes/`)
- **Middleware:** Handle authentication (`middleware/`)
- **Config:** Database connection (`config/`)
- **Server:** Entry point (`server.js`)

## 📄 Core Files Explained

### `server.js`

**Purpose:** Application entry point

**Responsibilities:**
1. Initialize Express app
2. Configure middleware (CORS, JSON parsing)
3. Connect to MongoDB
4. Register route handlers
5. Start server

**Code Structure:**
```javascript
const express = require('express')
const { connectDB } = require('./config/db')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Connect Database
connectDB()

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/products', require('./routes/products'))
// ... more routes

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
```

**Key Features:**
- CORS enabled for frontend communication
- JSON body parsing
- Static file serving (uploads)
- Health check endpoint

### `config/db.js`

**Purpose:** Database connection and initialization

**Functions:**

#### `connectDB()`
- Establishes MongoDB connection
- Creates default admin user if not exists
- Handles connection errors

**Code Structure:**
```javascript
const { MongoClient } = require('mongodb')

let db = null

const connectDB = async () => {
  const client = new MongoClient(MONGODB_URI)
  await client.connect()
  db = client.db()
  await createDefaultAdmin()
}

const getDB = () => {
  if (!db) throw new Error('Database not initialized')
  return db
}
```

**Default Admin Creation:**
- Checks if admin exists
- Creates admin with hashed password
- Email: `admin@gmail.com`
- Password: `admin123`

### `middleware/auth.js`

**Purpose:** Authentication and authorization middleware

**Functions:**

#### `authMiddleware`
- Verifies JWT token
- Extracts user from token
- Attaches user to request object
- Returns 401 if invalid

**Code Structure:**
```javascript
const authMiddleware = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')
  const decoded = jwt.verify(token, JWT_SECRET)
  const user = await db.collection('users').findOne({ _id: decoded.userId })
  req.user = user
  next()
}
```

#### `adminMiddleware`
- Checks if user is admin
- Must be used after `authMiddleware`
- Returns 403 if not admin

**Usage:**
```javascript
router.post('/products', authMiddleware, adminMiddleware, createProduct)
```

## 🛣️ Routes Explained

### `routes/auth.js`

**Endpoints:**

#### `POST /api/auth/register`
**Purpose:** User registration

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Process:**
1. Validate input
2. Check if user exists
3. Hash password
4. Create user in database
5. Generate JWT token
6. Return token and user data

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### `POST /api/auth/login`
**Purpose:** User authentication

**Request Body:**
```json
{
  "email": "admin@gmail.com",
  "password": "admin123"
}
```

**Process:**
1. Find user by email
2. Compare password hash
3. Generate JWT token
4. Return token and user data

#### `GET /api/auth/me`
**Purpose:** Get current user

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "user": {
    "id": "...",
    "name": "Admin",
    "email": "admin@gmail.com",
    "role": "admin"
  }
}
```

### `routes/products.js`

**Endpoints:**

#### `GET /api/products`
**Purpose:** Get products with filters

**Query Parameters:**
- `category` - Filter by category
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `inStock` - true/false
- `featured` - true/false
- `search` - Search query
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 9)
- `sort` - Sort option (newest, price-low, price-high, name)

**Example:**
```
GET /api/products?category=Pain%20%26%20Fever&minPrice=5&maxPrice=20&page=1&limit=9&sort=price-low
```

**Response:**
```json
{
  "products": [...],
  "totalPages": 5,
  "currentPage": 1,
  "total": 45
}
```

**Filtering Logic:**
```javascript
let query = {}

if (category) query.category = category
if (minPrice || maxPrice) {
  query.price = {}
  if (minPrice) query.price.$gte = parseFloat(minPrice)
  if (maxPrice) query.price.$lte = parseFloat(maxPrice)
}
if (inStock === 'true') query.stock = { $gt: 0 }
if (search) {
  query.$or = [
    { name: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ]
}
```

#### `GET /api/products/:id`
**Purpose:** Get single product by ID

#### `GET /api/products/slug/:slug`
**Purpose:** Get product by slug

#### `POST /api/products` (Admin)
**Purpose:** Create product

**Request Body:**
```json
{
  "name": "Paracetamol 500mg",
  "description": "Pain relief",
  "price": 5.99,
  "category": "Pain & Fever",
  "stock": 100,
  "image": "https://example.com/image.jpg",
  "featured": true,
  "slug": "paracetamol-500mg",
  "specifications": {
    "Dosage": "500mg",
    "Pack Size": "20 tablets"
  }
}
```

#### `PUT /api/products/:id` (Admin)
**Purpose:** Update product

#### `DELETE /api/products/:id` (Admin)
**Purpose:** Delete product

### `routes/orders.js`

**Endpoints:**

#### `GET /api/orders`
**Purpose:** Get orders

**Behavior:**
- Admin: Gets all orders
- User: Gets only their orders

#### `GET /api/orders/:id`
**Purpose:** Get single order

**Authorization:**
- Admin can view any order
- Users can only view their own orders

#### `POST /api/orders`
**Purpose:** Create order

**Request Body:**
```json
{
  "items": [
    {
      "productId": "...",
      "name": "Paracetamol",
      "price": 5.99,
      "quantity": 2
    }
  ],
  "deliveryInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Street",
    "city": "City",
    "zipCode": "12345"
  },
  "paymentMethod": "cod",
  "totalAmount": 11.98
}
```

**Process:**
1. Validate order data
2. Update product stock (decrement)
3. Create order document
4. Generate order number
5. Return order

**Stock Update:**
```javascript
for (const item of items) {
  await db.collection('products').updateOne(
    { _id: new ObjectId(item.productId) },
    { $inc: { stock: -item.quantity } }
  )
}
```

#### `PUT /api/orders/:id` (Admin)
**Purpose:** Update order status

**Request Body:**
```json
{
  "status": "processing"
}
```

**Status Values:**
- `pending`
- `processing`
- `shipped`
- `completed`
- `cancelled`

### `routes/categories.js`

**Endpoints:**

#### `GET /api/categories`
**Purpose:** Get all categories

#### `POST /api/categories` (Admin)
**Purpose:** Create category

#### `PUT /api/categories/:id` (Admin)
**Purpose:** Update category

#### `DELETE /api/categories/:id` (Admin)
**Purpose:** Delete category

### `routes/banners.js`

**Endpoints:**

Similar structure to categories:
- `GET /api/banners` - Get all banners
- `POST /api/banners` (Admin) - Create banner
- `PUT /api/banners/:id` (Admin) - Update banner
- `DELETE /api/banners/:id` (Admin) - Delete banner

**Banner Types:**
- `hero` - Hero banner
- `ad` - Advertisement banner

**Banner Positions:**
- `single` - Single full-width banner
- `double` - Two side-by-side banners

### `routes/services.js`

**Endpoints:**

Standard CRUD operations:
- `GET /api/services`
- `POST /api/services` (Admin)
- `PUT /api/services/:id` (Admin)
- `DELETE /api/services/:id` (Admin)

### `routes/admin.js`

**Endpoints:**

#### `GET /api/admin/dashboard`
**Purpose:** Get dashboard statistics

**Response:**
```json
{
  "totalUsers": 150,
  "totalProducts": 45,
  "totalSales": 12500.50,
  "totalOrders": 200,
  "lowStockProducts": [
    {
      "_id": "...",
      "name": "Product Name",
      "stock": 5
    }
  ]
}
```

**Calculation Logic:**
```javascript
const totalUsers = await db.collection('users').countDocuments({ role: 'user' })
const totalProducts = await db.collection('products').countDocuments()
const orders = await db.collection('orders').find({}).toArray()
const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0)
const lowStockProducts = await db.collection('products')
  .find({ stock: { $lt: 10 } })
  .toArray()
```

### `routes/payment.js`

**Endpoints:**

#### `POST /api/payment/process`
**Purpose:** Process payment (demo)

**Request Body:**
```json
{
  "paymentMethod": "cod",
  "amount": 50.99,
  "orderId": "..."
}
```

**Payment Methods:**
- `cod` - Cash on Delivery (always succeeds)
- `online` - Online payment (demo - always succeeds)

**Response:**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "paymentId": "PAY-1234567890",
  "orderId": "..."
}
```

## 🔐 Security Features

### Password Hashing

**Library:** bcryptjs

**Implementation:**
```javascript
const hashedPassword = await bcrypt.hash(password, 10)
const isMatch = await bcrypt.compare(password, hashedPassword)
```

**Salt Rounds:** 10 (recommended)

### JWT Authentication

**Token Generation:**
```javascript
const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
)
```

**Token Verification:**
```javascript
const decoded = jwt.verify(token, process.env.JWT_SECRET)
```

**Token Expiry:** 7 days

### Authorization

**Role-Based Access:**
- Admin routes protected with `adminMiddleware`
- User routes protected with `authMiddleware`
- Order access restricted to owner or admin

## 🗄️ Database Schema

### Collections

#### `users`
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ('user' | 'admin'),
  createdAt: Date
}
```

#### `products`
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  image: String (URL),
  featured: Boolean,
  slug: String,
  specifications: Object,
  createdAt: Date,
  updatedAt: Date
}
```

#### `orders`
```javascript
{
  _id: ObjectId,
  userId: String,
  items: Array,
  deliveryInfo: Object,
  paymentMethod: String,
  totalAmount: Number,
  status: String,
  orderNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### `categories`
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### `banners`
```javascript
{
  _id: ObjectId,
  title: String,
  subtitle: String,
  image: String (URL),
  type: String ('hero' | 'ad'),
  position: String ('single' | 'double'),
  link: String (URL, optional),
  createdAt: Date,
  updatedAt: Date
}
```

#### `services`
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  icon: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔄 Data Flow

### Request Flow

```
Client Request
    ↓
Express Middleware (CORS, JSON)
    ↓
Route Handler
    ↓
Authentication Middleware (if protected)
    ↓
Admin Middleware (if admin route)
    ↓
Business Logic
    ↓
Database Operation
    ↓
Response to Client
```

### Order Creation Flow

```
1. Client sends order data
2. Validate authentication
3. Validate order data
4. Check product availability
5. Update product stock
6. Create order document
7. Generate order number
8. Return order confirmation
```

## 🛠️ Utility Functions

### Database Operations

**Pattern:**
```javascript
const db = getDB()
const result = await db.collection('collectionName')
  .find(query)
  .sort(sortOption)
  .skip(skip)
  .limit(limit)
  .toArray()
```

### Error Handling

**Pattern:**
```javascript
try {
  // Operation
  res.json(result)
} catch (error) {
  res.status(500).json({ 
    message: 'Server error', 
    error: error.message 
  })
}
```

## 📊 Query Patterns

### Filtering
```javascript
let query = {}
if (category) query.category = category
if (minPrice) query.price = { $gte: minPrice }
```

### Sorting
```javascript
let sortOption = {}
switch (sort) {
  case 'price-low': sortOption = { price: 1 }; break
  case 'price-high': sortOption = { price: -1 }; break
  default: sortOption = { createdAt: -1 }
}
```

### Pagination
```javascript
const skip = (page - 1) * limit
const products = await collection
  .find(query)
  .skip(skip)
  .limit(limit)
  .toArray()
const total = await collection.countDocuments(query)
```

### Search
```javascript
query.$or = [
  { name: { $regex: search, $options: 'i' } },
  { description: { $regex: search, $options: 'i' } },
  { category: { $regex: search, $options: 'i' } }
]
```

## 🧪 Testing Endpoints

### Using curl

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"admin123"}'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products?category=Pain%20%26%20Fever
```

**Create Product (with token):**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Test Product","price":10,"stock":50}'
```

## 🚀 Performance Considerations

### Database Indexing

**Recommended Indexes:**
```javascript
// Products collection
db.products.createIndex({ category: 1 })
db.products.createIndex({ price: 1 })
db.products.createIndex({ featured: 1 })
db.products.createIndex({ slug: 1 }, { unique: true })

// Orders collection
db.orders.createIndex({ userId: 1 })
db.orders.createIndex({ orderNumber: 1 }, { unique: true })

// Users collection
db.users.createIndex({ email: 1 }, { unique: true })
```

### Caching

- Consider Redis for session storage
- Cache frequently accessed data
- Implement response caching

### Optimization

- Use projection to limit fields
- Implement pagination
- Optimize database queries
- Use connection pooling

---

**Need API details?** Check individual route files or refer to `FRONTEND_STRUCTURE.md` for integration examples!

