# PharmaCare E-Pharmacy Management System
## Complete Project Documentation & Instructions

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Code Implementation Details](#code-implementation-details)
6. [Database Schema](#database-schema)
7. [API Endpoints](#api-endpoints)
8. [Authentication & Authorization](#authentication--authorization)
9. [Key User Flows](#key-user-flows)
10. [Admin Panel Guide](#admin-panel-guide)
11. [Deployment Guide](#deployment-guide)
12. [Maintenance & Support](#maintenance--support)

---

## 🎯 Project Overview

**PharmaCare** is a complete E-Pharmacy Management System that allows customers to browse, search, and purchase medicines online, while providing administrators with a comprehensive dashboard to manage products, orders, categories, banners, and users.

### What This System Does:

1. **Customer-Facing Features:**
   - Browse and search medicines by category, price, and availability
   - View detailed product information
   - Add products to shopping cart
   - Place orders with delivery information
   - Track order status
   - User authentication and profile management

2. **Admin Features:**
   - Manage products (add, edit, delete, stock management)
   - Manage categories
   - Manage banners (hero banners and ad banners)
   - Manage services
   - View and update orders
   - View dashboard statistics
   - Manage users
   - Low stock alerts

### System Architecture:

- **Frontend:** Next.js 14 (React) - User interface
- **Backend:** Node.js + Express - API server
- **Database:** MongoDB - Data storage
- **Communication:** RESTful API between frontend and backend

---

## ✨ Features

### Customer Features

#### 1. **Homepage**
- **Hero Banner:** Large promotional banner with customizable title, subtitle, and background image
- **Services Section:** Displays pharmacy services (Online Ordering, Medicine Sales, Home Delivery, Customer Support)
- **New Arrivals:** Shows the 8 most recently added products
- **Featured Products:** Displays products marked as "featured" by admin
- **Ad Banners:** Promotional banners (single or double layout)

#### 2. **Shop Page**
- **Advanced Filtering:**
  - Filter by category
  - Filter by price range (min/max)
  - Filter by availability (in stock/out of stock)
  - Search by product name, description, or category
- **Sorting Options:**
  - Newest first
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
- **Pagination:** Displays 9 products per page
- **Responsive Design:** Adapts to mobile, tablet, and desktop

#### 3. **Product Details Page**
- Full product information
- Product specifications
- Stock availability indicator
- Quantity selector
- Add to Cart button
- Buy Now button (adds to cart and redirects to checkout)

#### 4. **Shopping Cart**
- **Side Cart:** Floating side panel that opens automatically when items are added
- **Cart Page:** Full-page cart view
- **Features:**
  - View all cart items
  - Update quantities (+/- buttons)
  - Remove items
  - View subtotal and total
  - Proceed to checkout

#### 5. **Checkout Process**
- **Delivery Information:**
  - Full name, email, phone (11 digits)
  - Delivery address, city, zip code
  - Delivery location (Inside Dhaka: ৳60 / Outside Dhaka: ৳120)
- **Payment Methods:**
  - Cash on Delivery (COD)
  - Online Payment (Demo)
- **Order Summary:** Shows items, quantities, prices, delivery charge, and total
- **Order Placement:** Creates order in database and processes payment

#### 6. **Order Success Page**
- Displays order confirmation
- Shows order number, status, total amount
- Lists order items
- Shows delivery address
- Options to continue shopping or go home

#### 7. **User Dashboard**
- View order history
- Track order status
- Cancel pending orders (with stock restoration)

#### 8. **Authentication**
- User registration (name, email, password, phone)
- User login
- Automatic login after registration
- Role-based redirection (admin → admin panel, user → homepage)
- Session management with JWT tokens

### Admin Features

#### 1. **Admin Dashboard**
- **Statistics Cards:**
  - Total Users
  - Total Products
  - Total Sales (in BDT)
  - Total Orders
- **Sales Trend Chart:** Last 7 days sales visualization
- **Orders by Status:** Breakdown of orders (Pending, Processing, Shipped, Completed, Cancelled)
- **Low Stock Alerts:** Products with stock < 10 units

#### 2. **Product Management**
- **Add Product:**
  - Name, description, price, stock
  - Category selection
  - Image URL
  - Slug (for SEO-friendly URLs)
  - Featured checkbox
  - Specifications (JSON object)
- **Edit Product:** Update any product field
- **Delete Product:** Remove products from system
- **Stock Management:** Update stock quantities
- **Low Stock Indicator:** Visual warning for products with stock < 10

#### 3. **Category Management**
- Add categories (name, description)
- Edit categories
- Delete categories
- Categories appear in navigation bar and shop filters

#### 4. **Banner Management**
- **Hero Banners:**
  - Main homepage banner
  - Background image
  - Title and subtitle text
  - Optional link
- **Ad Banners:**
  - Single banner (full width)
  - Double banner (two side-by-side banners)
  - Image, title, subtitle, link

#### 5. **Service Management**
- Add services (name, description, icon)
- Edit services
- Delete services
- Services appear on homepage

#### 6. **Order Management**
- View all orders
- Filter by status
- Update order status:
  - Pending → Processing → Shipped → Completed
  - Or mark as Cancelled
- View customer details
- View order items and totals

#### 7. **User Management**
- View all registered users
- Edit user information (name, email, phone, role)
- Delete users (cannot delete admin)
- View user registration dates

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14.2.5 | React framework with App Router |
| **React** | 18.3.1 | UI library |
| **TypeScript** | 5.5.3 | Type-safe JavaScript |
| **TailwindCSS** | 3.4.4 | Utility-first CSS framework |
| **React Icons** | 5.2.1 | Icon library |
| **React Hot Toast** | 2.6.0 | Toast notifications |
| **js-cookie** | 3.0.5 | Cookie management |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18+ | JavaScript runtime |
| **Express.js** | 4.18.2 | Web framework |
| **MongoDB** | 6.3.0 | Database (native driver) |
| **bcryptjs** | 2.4.3 | Password hashing |
| **jsonwebtoken** | 9.0.2 | JWT authentication |
| **CORS** | 2.8.5 | Cross-origin requests |
| **dotenv** | 16.3.1 | Environment variables |
| **multer** | 1.4.5 | File uploads (if needed) |

### Development Tools

- **nodemon** - Auto-restart server during development
- **TypeScript** - Type checking
- **ESLint** - Code linting

---

## 📁 Project Structure

### Complete Folder Structure

```
pharmacare-management-system/
│
├── backend/                          # Backend API Server
│   ├── config/
│   │   └── db.js                    # MongoDB connection configuration
│   ├── middleware/
│   │   └── auth.js                 # Authentication & authorization middleware
│   ├── routes/
│   │   ├── auth.js                 # Authentication routes (register, login, profile)
│   │   ├── products.js             # Product CRUD operations
│   │   ├── orders.js               # Order management routes
│   │   ├── categories.js           # Category CRUD operations
│   │   ├── banners.js              # Banner CRUD operations
│   │   ├── services.js             # Service CRUD operations
│   │   ├── admin.js                # Admin dashboard & user management
│   │   └── payment.js              # Payment processing (demo)
│   ├── scripts/
│   │   └── seed.js                 # Database seeding script
│   ├── utils/
│   │   └── serialize.js            # MongoDB ObjectId serialization utility
│   ├── server.js                   # Express server entry point
│   ├── package.json                # Backend dependencies
│   └── .env                        # Environment variables (create this)
│
├── frontend/                        # Next.js Frontend Application
│   ├── app/                        # Next.js App Router directory
│   │   ├── admin/                 # Admin panel pages
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx       # Admin dashboard
│   │   │   ├── products/
│   │   │   │   ├── page.tsx       # Product list (admin)
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx   # Edit product page
│   │   │   ├── categories/
│   │   │   │   └── page.tsx       # Category management
│   │   │   ├── banners/
│   │   │   │   └── page.tsx       # Banner management
│   │   │   ├── orders/
│   │   │   │   └── page.tsx       # Order management
│   │   │   ├── users/
│   │   │   │   └── page.tsx       # User management
│   │   │   └── settings/          # Settings (if implemented)
│   │   ├── shop/
│   │   │   └── page.tsx           # Shop page with filters
│   │   ├── product/
│   │   │   └── [slug]/
│   │   │       └── page.tsx       # Product details page
│   │   ├── cart/
│   │   │   └── page.tsx           # Shopping cart page
│   │   ├── checkout/
│   │   │   └── page.tsx           # Checkout page
│   │   ├── order-success/
│   │   │   └── page.tsx           # Order confirmation page
│   │   ├── dashboard/
│   │   │   └── page.tsx           # User dashboard
│   │   ├── login/
│   │   │   └── page.tsx           # Login page
│   │   ├── register/
│   │   │   └── page.tsx           # Registration page
│   │   ├── services/
│   │   │   └── page.tsx           # Services page
│   │   ├── contact/
│   │   │   └── page.tsx           # Contact page
│   │   ├── layout.tsx              # Root layout (Navbar, Footer, Providers)
│   │   ├── page.tsx               # Homepage
│   │   ├── providers.tsx          # Auth context provider
│   │   ├── globals.css             # Global styles
│   │   └── favicon.ico             # Site icon
│   ├── components/                 # Reusable React components
│   │   ├── Navbar.tsx             # Navigation bar with search
│   │   ├── Footer.tsx              # Footer component
│   │   ├── CategoriesBar.tsx      # Categories navigation bar
│   │   ├── HomePage.tsx           # Homepage content component
│   │   ├── ProductCard.tsx        # Product card component
│   │   ├── SideCart.tsx           # Floating side cart
│   │   ├── AdminLayout.tsx        # Admin panel layout
│   │   └── ConfirmModal.tsx       # Confirmation modal
│   ├── contexts/                   # React Context providers
│   │   └── CartContext.tsx        # Shopping cart state management
│   ├── lib/                        # Utility functions
│   │   └── api.ts                 # API client functions
│   ├── package.json               # Frontend dependencies
│   ├── tsconfig.json               # TypeScript configuration
│   ├── tailwind.config.js          # TailwindCSS configuration
│   ├── next.config.js              # Next.js configuration
│   └── .env.local                  # Frontend environment variables (create this)
│
└── Documentation Files
    ├── README.md                   # Main project README
    ├── PROJECT_DETAILS_AND_INSTRUCTIONS.md  # This file
    ├── SETUP.md                    # Setup instructions
    ├── ADMIN_PANEL.md              # Admin panel guide
    ├── BACKEND_STRUCTURE.md        # Backend structure details
    ├── FRONTEND_STRUCTURE.md       # Frontend structure details
    └── ENVIRONMENT_VARIABLES.md   # Environment variables guide
```

---

## 💻 Code Implementation Details

### Backend Implementation

#### 1. **Server Entry Point (`backend/server.js`)**

**Purpose:** Initializes Express server, configures middleware, connects to database, and sets up routes.

**Key Components:**
- **CORS Configuration:** Allows frontend to communicate with backend
- **Body Parser:** Parses JSON and URL-encoded request bodies
- **Static Files:** Serves uploaded files from `/uploads` directory
- **Route Registration:** All API routes are registered here
- **Health Check:** `/api/health` endpoint for server status

**How It Works:**
```javascript
1. Loads environment variables from .env
2. Creates Express app instance
3. Configures CORS (allows frontend origin)
4. Sets up body parsing middleware
5. Connects to MongoDB database
6. Registers all route handlers
7. Starts listening on PORT (default: 5000)
```

#### 2. **Database Configuration (`backend/config/db.js`)**

**Purpose:** Manages MongoDB connection and creates default admin user.

**Key Functions:**
- `connectDB()`: Establishes MongoDB connection
- `getDB()`: Returns database instance
- `createDefaultAdmin()`: Creates admin user if doesn't exist

**How It Works:**
```javascript
1. Creates MongoDB client with connection string from .env
2. Connects to database
3. Stores database instance in module-level variable
4. Automatically creates admin user (admin@gmail.com / admin123)
5. Exports functions for use in routes
```

#### 3. **Authentication Middleware (`backend/middleware/auth.js`)**

**Purpose:** Protects routes and verifies user authentication.

**Key Functions:**
- `authMiddleware`: Verifies JWT token and attaches user to request
- `adminMiddleware`: Ensures user has admin role

**How It Works:**
```javascript
authMiddleware:
1. Extracts token from Authorization header
2. Verifies token using JWT_SECRET
3. Finds user in database using userId from token
4. Attaches user object to req.user
5. Calls next() to continue request

adminMiddleware:
1. Checks if req.user exists (must be called after authMiddleware)
2. Verifies user.role === 'admin'
3. Allows or denies access accordingly
```

#### 4. **Route Files**

Each route file follows a similar pattern:

**Structure:**
```javascript
- GET routes: Fetch data (may require auth/admin)
- POST routes: Create new records (require auth/admin)
- PUT routes: Update existing records (require auth/admin)
- DELETE routes: Remove records (require auth/admin)
```

**Common Patterns:**
- **Query Building:** Dynamic MongoDB queries based on request parameters
- **Pagination:** Skip and limit for large datasets
- **Sorting:** Multiple sort options (price, date, name)
- **Error Handling:** Try-catch blocks with appropriate HTTP status codes
- **Serialization:** Converts MongoDB ObjectIds to strings for JSON response

#### 5. **Utility Functions (`backend/utils/serialize.js`)**

**Purpose:** Converts MongoDB ObjectIds to strings for JSON serialization.

**Why Needed:** MongoDB ObjectIds are objects, not strings. When sending JSON responses, they need to be converted to strings.

**How It Works:**
```javascript
1. Recursively traverses document/array
2. Finds all _id fields
3. Converts ObjectId instances to strings
4. Handles nested objects and arrays
5. Returns serialized data
```

### Frontend Implementation

#### 1. **App Router Structure (`frontend/app/`)**

**Next.js 14 App Router:** Uses file-based routing where folders represent routes.

**Key Files:**
- `layout.tsx`: Root layout wraps all pages (Navbar, Footer, Providers)
- `page.tsx`: Homepage route (`/`)
- `providers.tsx`: Auth context provider

**How Routing Works:**
```
/app/shop/page.tsx          → /shop
/app/product/[slug]/page.tsx → /product/medicine-name
/app/admin/dashboard/page.tsx → /admin/dashboard
```

#### 2. **Context Providers**

**CartContext (`frontend/contexts/CartContext.tsx`):**
- Manages shopping cart state
- Persists cart to localStorage
- Provides functions: addToCart, removeFromCart, updateQuantity, clearCart, getTotal
- Auto-opens sidecart when item added

**AuthContext (`frontend/app/providers.tsx`):**
- Manages user authentication state
- Stores JWT token in cookies
- Provides login, logout, fetchUser functions
- Auto-fetches user on app load if token exists

#### 3. **API Client (`frontend/lib/api.ts`)**

**Purpose:** Centralized API communication layer.

**Key Features:**
- Automatic token injection from cookies
- Error handling
- ID validation and encoding
- Consistent request/response handling

**How It Works:**
```typescript
1. Reads token from cookies
2. Adds Authorization header to requests
3. Handles ID encoding/decoding
4. Makes fetch requests to backend
5. Parses JSON responses
6. Throws errors for failed requests
```

#### 4. **Components**

**Navbar (`frontend/components/Navbar.tsx`):**
- Responsive navigation bar
- Search functionality
- Cart icon with badge
- User menu (login/logout/admin)
- Mobile sidebar menu
- Categories bar

**ProductCard (`frontend/components/ProductCard.tsx`):**
- Displays product image, name, price
- Stock status indicator
- Add to Cart button
- Buy Now button
- Clickable to product details page

**SideCart (`frontend/components/SideCart.tsx`):**
- Floating side panel
- Shows cart items
- Quantity controls
- Remove items
- Total calculation
- Checkout button

**HomePage (`frontend/components/HomePage.tsx`):**
- Fetches banners, services, products
- Displays hero banner
- Shows services section
- Displays new arrivals and featured products
- Renders ad banners

#### 5. **Page Components**

**Shop Page (`frontend/app/shop/page.tsx`):**
- Filter sidebar (category, price, availability, sort)
- Product grid
- Pagination
- Search functionality
- URL query parameter handling

**Checkout Page (`frontend/app/checkout/page.tsx`):**
- Three-column layout (items, delivery info, payment)
- Form validation
- Delivery charge calculation
- Order creation
- Payment processing
- Redirect to success page

**Admin Dashboard (`frontend/app/admin/dashboard/page.tsx`):**
- Fetches statistics
- Displays metric cards
- Sales trend chart
- Orders by status breakdown
- Low stock alerts

---

## 🗄️ Database Schema

### MongoDB Collections

#### 1. **Users Collection**

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String ('user' | 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email`: Unique index

**Default Admin:**
- Email: `admin@gmail.com`
- Password: `admin123` (hashed with bcrypt)

#### 2. **Products Collection**

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  stock: Number,
  category: String,
  image: String (URL),
  slug: String (URL-friendly),
  featured: Boolean,
  specifications: Object (key-value pairs),
  createdAt: Date,
  updatedAt: Date
}
```

**Fields Explained:**
- `slug`: Used in URL (e.g., `/product/paracetamol-500mg`)
- `featured`: If true, appears in homepage featured section
- `specifications`: Flexible object for product details (e.g., { dosage: "500mg", manufacturer: "ABC Pharma" })

#### 3. **Orders Collection**

```javascript
{
  _id: ObjectId,
  userId: String (user's _id),
  orderNumber: String (e.g., "ORD-1234567890"),
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
      image: String,
      specifications: Object
    }
  ],
  deliveryInfo: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    zipCode: String,
    deliveryLocation: String ('inside' | 'outside'),
    deliveryCharge: Number
  },
  paymentMethod: String ('cod' | 'online'),
  subtotal: Number,
  deliveryCharge: Number,
  totalAmount: Number,
  status: String ('pending' | 'processing' | 'shipped' | 'completed' | 'cancelled'),
  cancellationNote: String (optional),
  cancelledAt: Date (optional),
  createdAt: Date,
  updatedAt: Date
}
```

**Order Status Flow:**
```
pending → processing → shipped → completed
         ↓
      cancelled
```

#### 4. **Categories Collection**

```javascript
{
  _id: ObjectId,
  name: String (unique),
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Usage:**
- Appears in navigation bar
- Used for filtering products
- Displayed in shop page sidebar

#### 5. **Banners Collection**

```javascript
{
  _id: ObjectId,
  type: String ('hero' | 'ad'),
  layout: String ('single' | 'double') // Only for 'ad' type
  image: String (URL),
  title: String,
  subtitle: String,
  link: String (optional URL),
  createdAt: Date,
  updatedAt: Date
}
```

**Banner Types:**
- **Hero:** Main homepage banner (one at a time, full width)
- **Ad Single:** Full-width promotional banner
- **Ad Double:** Two side-by-side banners

#### 6. **Services Collection**

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  icon: String (icon name or URL),
  createdAt: Date,
  updatedAt: Date
}
```

**Usage:**
- Displayed on homepage services section
- If no services exist, default services are shown

---

## 🔌 API Endpoints

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-backend-domain.com/api
```

### Authentication Endpoints

#### `POST /api/auth/register`
**Purpose:** Register new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "01712345678"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "01712345678",
    "role": "user"
  }
}
```

#### `POST /api/auth/login`
**Purpose:** Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as register

#### `GET /api/auth/me`
**Purpose:** Get current authenticated user

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "01712345678",
    "role": "user"
  }
}
```

#### `PUT /api/auth/profile`
**Purpose:** Update user profile

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "01787654321"
}
```

### Product Endpoints

#### `GET /api/products`
**Purpose:** Get all products with filters

**Query Parameters:**
- `category`: Filter by category name
- `minPrice`: Minimum price
- `maxPrice`: Maximum price
- `inStock`: `true` or `false`
- `featured`: `true` or `false`
- `search`: Search term (searches name, description, category)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 9)
- `sort`: `newest`, `price-low`, `price-high`, `name`

**Example:**
```
GET /api/products?category=Antibiotic&minPrice=100&maxPrice=500&page=1&limit=9&sort=price-low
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

#### `GET /api/products/:id`
**Purpose:** Get single product by ID

**Response:**
```json
{
  "_id": "product_id",
  "name": "Paracetamol 500mg",
  "description": "...",
  "price": 50,
  "stock": 100,
  ...
}
```

#### `GET /api/products/slug/:slug`
**Purpose:** Get product by slug

**Example:** `GET /api/products/slug/paracetamol-500mg`

#### `POST /api/products`
**Purpose:** Create product (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "New Medicine",
  "description": "Description here",
  "price": 100,
  "stock": 50,
  "category": "Antibiotic",
  "image": "https://example.com/image.jpg",
  "slug": "new-medicine",
  "featured": true,
  "specifications": {
    "dosage": "500mg",
    "manufacturer": "ABC Pharma"
  }
}
```

#### `PUT /api/products/:id`
**Purpose:** Update product (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:** Same as POST (only include fields to update)

#### `DELETE /api/products/:id`
**Purpose:** Delete product (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

### Order Endpoints

#### `GET /api/orders`
**Purpose:** Get orders

**Headers:** `Authorization: Bearer <token>`

**Response:**
- **Admin:** All orders
- **User:** Only their orders

#### `GET /api/orders/:id`
**Purpose:** Get single order

**Headers:** `Authorization: Bearer <token>`

**Response:** Order object

#### `POST /api/orders`
**Purpose:** Create order

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "items": [
    {
      "productId": "product_id",
      "name": "Product Name",
      "price": 100,
      "quantity": 2,
      "image": "image_url",
      "specifications": {}
    }
  ],
  "deliveryInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "01712345678",
    "address": "123 Main St",
    "city": "Dhaka",
    "zipCode": "1200",
    "deliveryLocation": "inside",
    "deliveryCharge": 60
  },
  "paymentMethod": "cod",
  "totalAmount": 260,
  "subtotal": 200,
  "deliveryCharge": 60
}
```

**Note:** Automatically updates product stock

#### `PUT /api/orders/:id`
**Purpose:** Update order status (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "processing"
}
```

#### `POST /api/orders/:id/cancel`
**Purpose:** Cancel order (User only, pending orders only)

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "cancellationNote": "Changed my mind"
}
```

**Note:** Automatically restores product stock

### Category Endpoints

#### `GET /api/categories`
**Purpose:** Get all categories

**Response:**
```json
[
  {
    "_id": "category_id",
    "name": "Antibiotic",
    "description": "..."
  }
]
```

#### `POST /api/categories`
**Purpose:** Create category (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "New Category",
  "description": "Category description"
}
```

#### `PUT /api/categories/:id`
**Purpose:** Update category (Admin only)

#### `DELETE /api/categories/:id`
**Purpose:** Delete category (Admin only)

### Banner Endpoints

#### `GET /api/banners`
**Purpose:** Get all banners

#### `POST /api/banners`
**Purpose:** Create banner (Admin only)

**Request Body:**
```json
{
  "type": "hero",
  "image": "https://example.com/banner.jpg",
  "title": "Banner Title",
  "subtitle": "Banner Subtitle",
  "link": "https://example.com"
}
```

**For Ad Double:**
```json
{
  "type": "ad",
  "layout": "double",
  "image": "https://example.com/banner1.jpg",
  "title": "Banner 1",
  ...
}
```

#### `PUT /api/banners/:id`
**Purpose:** Update banner (Admin only)

#### `DELETE /api/banners/:id`
**Purpose:** Delete banner (Admin only)

### Service Endpoints

#### `GET /api/services`
**Purpose:** Get all services

#### `POST /api/services`
**Purpose:** Create service (Admin only)

#### `PUT /api/services/:id`
**Purpose:** Update service (Admin only)

#### `DELETE /api/services/:id`
**Purpose:** Delete service (Admin only)

### Admin Endpoints

#### `GET /api/admin/dashboard`
**Purpose:** Get dashboard statistics (Admin only)

**Headers:** `Authorization: Bearer <admin_token>`

**Response:**
```json
{
  "totalUsers": 150,
  "totalProducts": 500,
  "totalSales": 50000,
  "totalOrders": 200,
  "lowStockProducts": [...]
}
```

#### `GET /api/admin/users`
**Purpose:** Get all users (Admin only)

#### `PUT /api/admin/users/:id`
**Purpose:** Update user (Admin only)

#### `DELETE /api/admin/users/:id`
**Purpose:** Delete user (Admin only)

### Payment Endpoints

#### `POST /api/payment/process`
**Purpose:** Process payment (Demo)

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "paymentMethod": "cod",
  "amount": 260,
  "orderId": "order_id"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "paymentId": "PAY-1234567890",
  "orderId": "order_id"
}
```

**Note:** This is a demo implementation. For production, integrate with actual payment gateway.

---

## 🔐 Authentication & Authorization

### Authentication Flow

1. **User Registration:**
   ```
   User fills form → POST /api/auth/register
   → Backend hashes password → Creates user → Returns JWT token
   → Frontend stores token in cookie → User logged in
   ```

2. **User Login:**
   ```
   User enters credentials → POST /api/auth/login
   → Backend verifies password → Returns JWT token
   → Frontend stores token in cookie → User logged in
   ```

3. **Authenticated Requests:**
   ```
   Frontend reads token from cookie → Adds to Authorization header
   → Backend middleware verifies token → Attaches user to request
   → Route handler processes request
   ```

### JWT Token Structure

```javascript
{
  userId: "user_object_id",
  iat: 1234567890,  // Issued at
  exp: 1234567890   // Expires at (7 days)
}
```

### Role-Based Access Control

**User Roles:**
- **`user`:** Regular customer
- **`admin`:** Administrator

**Access Control:**

| Route | User | Admin |
|-------|------|-------|
| View Products | ✅ | ✅ |
| Add to Cart | ✅ | ✅ |
| Place Order | ✅ | ✅ |
| View Own Orders | ✅ | ✅ |
| Cancel Own Order | ✅ | ✅ |
| Admin Dashboard | ❌ | ✅ |
| Manage Products | ❌ | ✅ |
| Manage Orders | ❌ | ✅ |
| Manage Users | ❌ | ✅ |

### Protected Routes

**Frontend Protection:**
- Admin routes check `user.role === 'admin'`
- Checkout requires authentication
- User dashboard requires authentication

**Backend Protection:**
- `authMiddleware`: Verifies token
- `adminMiddleware`: Verifies admin role
- Applied to routes that need protection

---

## 🔄 Key User Flows

### 1. Shopping Flow

```
1. User visits homepage
   ↓
2. Browses products or searches
   ↓
3. Clicks on product → Product details page
   ↓
4. Clicks "Add to Cart" → Sidecart opens
   ↓
5. Continues shopping or goes to cart page
   ↓
6. Reviews cart items
   ↓
7. Clicks "Checkout"
   ↓
8. Fills delivery information
   ↓
9. Selects payment method
   ↓
10. Clicks "Place Order"
    ↓
11. Order created → Stock updated → Payment processed
    ↓
12. Redirected to order success page
```

### 2. Order Management Flow (User)

```
1. User logs in
   ↓
2. Goes to Dashboard
   ↓
3. Views order history
   ↓
4. Clicks on order → View details
   ↓
5. If status is "pending" → Can cancel
   ↓
6. Cancellation restores stock
```

### 3. Order Management Flow (Admin)

```
1. Admin logs in → Redirected to admin dashboard
   ↓
2. Views order list
   ↓
3. Clicks on order → View details
   ↓
4. Updates status: Pending → Processing → Shipped → Completed
   ↓
5. Status change saved to database
```

### 4. Product Management Flow (Admin)

```
1. Admin goes to Products page
   ↓
2. Clicks "Add Product"
   ↓
3. Fills product form
   ↓
4. Clicks "Save Product"
   ↓
5. Product created → Appears in list
   ↓
6. Can edit or delete product
   ↓
7. Stock updates reflect immediately
```

### 5. Stock Management Flow

```
1. Product created with initial stock
   ↓
2. Order placed → Stock decreases automatically
   ↓
3. Order cancelled → Stock increases automatically
   ↓
4. Admin manually updates stock if needed
   ↓
5. Low stock alert (< 10 units) shown in dashboard
```

---

## 👨‍💼 Admin Panel Guide

### Accessing Admin Panel

1. **Login:**
   - Go to `/login`
   - Email: `admin@gmail.com`
   - Password: `admin123`
   - Click "Login"

2. **Automatic Redirect:**
   - Admin users are automatically redirected to `/admin/dashboard`
   - Regular users go to homepage

### Dashboard Overview

**Statistics Cards:**
- **Total Users:** Count of registered customers
- **Total Products:** Count of all products
- **Total Sales:** Sum of all order totals (in BDT)
- **Total Orders:** Count of all orders

**Charts & Visualizations:**
- **Sales Trend:** Bar chart showing last 7 days sales
- **Orders by Status:** Breakdown of orders by status

**Alerts:**
- **Low Stock Alert:** List of products with stock < 10

### Managing Products

**Adding a Product:**
1. Go to "Manage Products"
2. Click "Add Product"
3. Fill in:
   - Name (required)
   - Description
   - Price (required)
   - Stock (required)
   - Category (select from dropdown)
   - Image URL
   - Slug (URL-friendly name)
   - Featured (checkbox)
   - Specifications (JSON object)
4. Click "Save Product"

**Editing a Product:**
1. Click "Edit" on product card
2. Modify fields
3. Click "Update Product"

**Deleting a Product:**
1. Click "Delete" on product card
2. Confirm deletion
3. Product removed from system

**Stock Management:**
- Update stock in edit form
- Low stock products show warning icon
- Stock automatically decreases when orders are placed

### Managing Categories

**Adding a Category:**
1. Go to "Manage Categories"
2. Click "Add Category"
3. Enter name and description
4. Click "Save Category"

**Usage:**
- Categories appear in navigation bar
- Used for filtering products
- Products must belong to a category

### Managing Banners

**Hero Banner:**
- Only one hero banner displayed at a time
- Full-width banner on homepage
- Contains title, subtitle, background image

**Ad Banners:**
- **Single:** Full-width promotional banner
- **Double:** Two side-by-side banners
- Can have multiple ad banners

**Adding a Banner:**
1. Go to "Manage Banners"
2. Click "Add Banner"
3. Select type (Hero or Ad)
4. If Ad, select layout (Single or Double)
5. Enter image URL, title, subtitle
6. Optional: Add link
7. Click "Save Banner"

### Managing Orders

**Viewing Orders:**
1. Go to "Manage Orders"
2. See list of all orders
3. Click on order to view details

**Updating Order Status:**
1. Select order
2. Use status dropdown
3. Select new status
4. Status updated automatically

**Order Statuses:**
- **Pending:** Order placed, awaiting processing
- **Processing:** Order being prepared
- **Shipped:** Order dispatched
- **Completed:** Order delivered
- **Cancelled:** Order cancelled

### Managing Users

**Viewing Users:**
1. Go to "Manage Users"
2. See list of all registered users
3. View user details

**Editing Users:**
1. Click "Edit" on user
2. Modify name, email, phone, or role
3. Click "Update User"

**Deleting Users:**
1. Click "Delete" on user
2. Confirm deletion
3. User removed (cannot delete admin)

---

## 🚀 Deployment Guide

### Backend Deployment

#### Option 1: Railway / Render / Heroku

1. **Prepare Backend:**
   ```bash
   cd backend
   ```

2. **Create Production `.env`:**
   ```env
   PORT=5000
   MONGODB_URI=your_production_mongodb_uri
   JWT_SECRET=your_strong_secret_key_here
   NODE_ENV=production
   ALLOWED_ORIGINS=https://your-frontend-domain.com
   ```

3. **Deploy:**
   - Connect GitHub repository
   - Set environment variables
   - Deploy backend
   - Note the backend URL

#### Option 2: VPS / Server

1. **SSH into server**
2. **Install Node.js and MongoDB**
3. **Clone repository**
4. **Install dependencies:** `npm install`
5. **Set up `.env` file**
6. **Use PM2 for process management:**
   ```bash
   npm install -g pm2
   pm2 start server.js --name pharmacare-backend
   pm2 save
   pm2 startup
   ```

### Frontend Deployment

#### Option 1: Vercel (Recommended for Next.js)

1. **Prepare Frontend:**
   ```bash
   cd frontend
   ```

2. **Create Production `.env.local`:**
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api
   ```

3. **Deploy:**
   - Connect GitHub repository to Vercel
   - Set environment variables
   - Deploy
   - Vercel automatically builds and deploys

#### Option 2: Netlify

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Deploy `out` folder** (if using static export) or connect repository

#### Option 3: VPS / Server

1. **Build:**
   ```bash
   npm run build
   ```

2. **Start:**
   ```bash
   npm start
   ```

3. **Use PM2:**
   ```bash
   pm2 start npm --name pharmacare-frontend -- start
   ```

### Database Setup

#### MongoDB Atlas (Recommended)

1. **Create Account:** mongodb.com/cloud/atlas
2. **Create Cluster:** Free tier available
3. **Get Connection String:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/pharmacare?retryWrites=true&w=majority
   ```
4. **Whitelist IP:** Add your server IP or 0.0.0.0/0 for all
5. **Update Backend `.env`** with connection string

#### Local MongoDB

1. **Install MongoDB** on server
2. **Start MongoDB service**
3. **Use connection string:** `mongodb://localhost:27017/pharmacare`

### Post-Deployment Checklist

- [ ] Backend is running and accessible
- [ ] Frontend is running and accessible
- [ ] Database connection works
- [ ] Environment variables are set correctly
- [ ] CORS is configured for frontend domain
- [ ] Admin user exists (or seed database)
- [ ] SSL certificate installed (HTTPS)
- [ ] Health check endpoint works: `/api/health`

---

## 🔧 Maintenance & Support

### Regular Maintenance Tasks

1. **Database Backup:**
   - Set up automated MongoDB backups
   - Keep backups for at least 30 days

2. **Monitor Logs:**
   - Check backend logs for errors
   - Monitor API response times
   - Check for failed requests

3. **Update Dependencies:**
   - Regularly update npm packages
   - Check for security vulnerabilities
   - Test updates in development first

4. **Stock Management:**
   - Monitor low stock alerts
   - Update stock regularly
   - Remove out-of-stock products if needed

### Common Issues & Solutions

#### Issue: Products Not Loading

**Possible Causes:**
- Backend not running
- Database connection issue
- CORS configuration
- API URL incorrect

**Solutions:**
1. Check backend is running
2. Verify database connection
3. Check browser console for errors
4. Verify `NEXT_PUBLIC_API_URL` in frontend `.env.local`

#### Issue: Authentication Not Working

**Possible Causes:**
- JWT_SECRET mismatch
- Token expired
- Cookie issues

**Solutions:**
1. Check JWT_SECRET is same in backend
2. Clear browser cookies
3. Try logging in again
4. Check token expiration (7 days)

#### Issue: Orders Not Creating

**Possible Causes:**
- User not authenticated
- Cart empty
- Stock insufficient
- Database error

**Solutions:**
1. Verify user is logged in
2. Check cart has items
3. Verify product stock
4. Check backend logs for errors

#### Issue: Admin Panel Not Accessible

**Possible Causes:**
- User not admin role
- Token expired
- Route protection issue

**Solutions:**
1. Verify user role is 'admin'
2. Check admin user exists in database
3. Try logging out and back in
4. Verify admin routes are protected

### Performance Optimization

1. **Database Indexing:**
   - Add indexes on frequently queried fields
   - Index on `email` (already exists)
   - Consider indexes on `category`, `featured`, `stock`

2. **Image Optimization:**
   - Use CDN for images
   - Compress images before upload
   - Use Next.js Image component (already implemented)

3. **Caching:**
   - Cache product lists
   - Cache categories
   - Use Redis for session storage (optional)

4. **Pagination:**
   - Already implemented for products
   - Consider pagination for orders

### Security Best Practices

1. **Environment Variables:**
   - Never commit `.env` files
   - Use strong JWT_SECRET
   - Rotate secrets regularly

2. **Password Security:**
   - Passwords are hashed with bcrypt
   - Minimum password length (consider adding)
   - Password strength requirements (consider adding)

3. **API Security:**
   - All admin routes protected
   - User routes require authentication
   - CORS configured properly

4. **Input Validation:**
   - Validate all user inputs
   - Sanitize data before database operations
   - Use TypeScript for type safety

### Adding New Features

**To add a new feature:**

1. **Backend:**
   - Create route file in `backend/routes/`
   - Add route to `server.js`
   - Create API functions in `frontend/lib/api.ts`

2. **Frontend:**
   - Create page in `frontend/app/`
   - Create components if needed
   - Add navigation links

3. **Database:**
   - Create collection if needed
   - Update schema documentation

### Support Contacts

For technical support or questions:
- Check this documentation first
- Review code comments
- Check error logs
- Contact development team

---

## 📝 Additional Notes

### Important Files to Know

1. **`backend/server.js`:** Main server file - start here to understand backend
2. **`frontend/app/layout.tsx`:** Root layout - wraps all pages
3. **`frontend/lib/api.ts`:** All API calls - understand how frontend communicates with backend
4. **`backend/middleware/auth.js`:** Authentication logic - understand how security works
5. **`frontend/contexts/CartContext.tsx`:** Cart state management - understand shopping cart

### Code Conventions

- **Backend:** JavaScript (CommonJS)
- **Frontend:** TypeScript
- **Styling:** TailwindCSS utility classes
- **Icons:** React Icons (Fi prefix)
- **State Management:** React Context API
- **API Communication:** Fetch API

### Development Workflow

1. **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

### Testing Checklist

Before deploying:
- [ ] All pages load correctly
- [ ] Authentication works
- [ ] Products can be added to cart
- [ ] Orders can be placed
- [ ] Admin panel accessible
- [ ] Products can be managed
- [ ] Orders can be updated
- [ ] Search functionality works
- [ ] Filters work correctly
- [ ] Responsive design works on mobile

---

## 🎓 Learning Resources

### Understanding the Codebase

1. **Start with:** `backend/server.js` and `frontend/app/layout.tsx`
2. **Then explore:** Route files and page components
3. **Understand:** Context providers and API client
4. **Review:** Component structure and reusability

### Key Concepts

- **RESTful API:** Backend follows REST principles
- **JWT Authentication:** Token-based authentication
- **Context API:** React state management
- **Server-Side Rendering:** Next.js App Router
- **MongoDB:** NoSQL database with flexible schema

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Project:** PharmaCare E-Pharmacy Management System

---

*This documentation provides a comprehensive overview of the PharmaCare project. For specific implementation details, refer to the code comments and individual file documentation.*

