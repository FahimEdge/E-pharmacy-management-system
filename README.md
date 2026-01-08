# PharmaCare - E-Pharmacy Management System

A complete E-Pharmacy platform built with **Next.js 14**, **Node.js**, **Express**, and **MongoDB**. This project includes a full-featured frontend, backend API, and admin panel for managing an online pharmacy.

## 🚀 Features

### Frontend
- **Homepage** with hero banner, services section, new arrivals, featured products, and ad banners
- **Shop Page** with advanced filtering (category, price, availability, sorting) and pagination
- **Product Details** page with specifications, quantity selector, and variants
- **Shopping Cart** with floating sidecart that auto-opens on add to cart
- **Checkout** page with delivery information and payment method selection
- **Order Success** page with order details
- **User Authentication** (Login/Register) with role-based redirection
- **Search Functionality** across products, categories, and descriptions
- **Responsive Design** optimized for desktop, tablet, and mobile

### Backend API
- **User Authentication** (Register, Login, JWT-based)
- **Products CRUD** with filtering, sorting, and pagination
- **Orders Management** with status tracking
- **Categories Management** (dynamic categories)
- **Banners Management** (hero and ad banners)
- **Services Management**
- **Payment Processing** (demo: COD and online)
- **Admin Dashboard** with statistics (users, products, sales, low stock alerts)
- **Stock Tracking** with low stock notifications

### Admin Panel
- **Dashboard** with key metrics and low stock alerts
- **Products Management** (Add, Edit, Delete, Stock Management, Featured Products)
- **Categories Management** (Add, Edit, Delete)
- **Banners Management** (Hero banners, Ad banners - single and double)
- **Orders Management** (View and update order status)
- **Low Stock Notifications** displayed in dashboard and product list

## 📋 Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** (styling and animations)
- **React Icons** (icon library)
- **Axios** (API calls)
- **js-cookie** (cookie management)

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** (native driver, no Mongoose)
- **bcryptjs** (password hashing)
- **jsonwebtoken** (JWT authentication)
- **CORS** (cross-origin requests)

## 📁 Project Structure

```
pharmacare-management-system/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # Authentication middleware
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── products.js        # Product routes
│   │   ├── orders.js          # Order routes
│   │   ├── categories.js      # Category routes
│   │   ├── banners.js         # Banner routes
│   │   ├── services.js        # Service routes
│   │   ├── admin.js           # Admin routes
│   │   └── payment.js         # Payment routes
│   ├── scripts/
│   │   └── seed.js            # Database seeding script
│   ├── server.js              # Express server
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── admin/             # Admin panel pages
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── banners/
│   │   │   └── orders/
│   │   ├── shop/              # Shop page
│   │   ├── product/           # Product details
│   │   ├── cart/              # Cart page
│   │   ├── checkout/          # Checkout page
│   │   ├── order-success/     # Order success page
│   │   ├── login/             # Login page
│   │   ├── register/          # Register page
│   │   ├── services/          # Services page
│   │   ├── contact/           # Contact page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   └── providers.tsx      # Auth context provider
│   ├── components/
│   │   ├── Navbar.tsx         # Navigation bar
│   │   ├── Footer.tsx         # Footer
│   │   ├── CategoriesBar.tsx # Categories navigation
│   │   ├── HomePage.tsx       # Homepage content
│   │   ├── ProductCard.tsx   # Product card component
│   │   └── SideCart.tsx      # Floating sidecart
│   ├── contexts/
│   │   └── CartContext.tsx    # Cart state management
│   ├── lib/
│   │   └── api.ts            # API functions
│   └── package.json
│
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** or **yarn**

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/pharmacare
   JWT_SECRET=pharmacare_secret_key_change_in_production
   ```

4. **Start MongoDB:**
   - If using local MongoDB, ensure it's running
   - If using MongoDB Atlas, update `MONGODB_URI` in `.env`

5. **Seed the database (optional):**
   ```bash
   node scripts/seed.js
   ```
   This will create:
   - Default admin user: `admin@gmail.com` / `admin123`
   - Sample categories (Antibiotic, Cardiac, Diabetic, etc.)
   - Sample services
   - Sample products

6. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

## 🎯 Usage Guide

### Default Admin Credentials
- **Email:** `admin@gmail.com`
- **Password:** `admin123`

### User Registration
- Regular users can register with any email except `admin@gmail.com`
- After registration, users are automatically logged in

### Admin Panel Access
- Login with admin credentials
- You'll be redirected to `/admin/dashboard`
- Access all management features from the dashboard

### Adding Products (Admin)
1. Go to **Admin Panel → Manage Products**
2. Click **Add Product**
3. Fill in product details:
   - Name, Description, Price, Stock
   - Category, Image URL, Slug
   - Check "Featured" to show on homepage
4. Click **Save Product**

### Managing Categories (Admin)
1. Go to **Admin Panel → Manage Categories**
2. Click **Add Category**
3. Enter category name and description
4. Categories will appear in the categories bar and shop filters

### Managing Banners (Admin)
1. Go to **Admin Panel → Manage Banners**
2. Click **Add Banner**
3. Select banner type:
   - **Hero Banner:** Main homepage banner (left content + background)
   - **Ad Banner:** 
     - **Single:** Full-width banner
     - **Double:** Two side-by-side banners
4. Add image URL, title, subtitle, and optional link

### Managing Orders (Admin)
1. Go to **Admin Panel → Manage Orders**
2. View all orders with customer details
3. Update order status using the dropdown:
   - Pending → Processing → Shipped → Completed
   - Or mark as Cancelled

### Shopping Flow (User)
1. **Browse Products:** Visit shop page, use filters, search
2. **View Product:** Click on any product to see details
3. **Add to Cart:** Click "Add to Cart" - sidecart opens automatically
4. **Manage Cart:** Adjust quantities, remove items in sidecart or cart page
5. **Checkout:** Fill delivery information, select payment method
6. **Place Order:** Order is created and payment processed (demo)
7. **Order Success:** View order confirmation and details

### Search Functionality
- Search works across product names, descriptions, and categories
- Search results are displayed on the shop page
- Search query is preserved in URL for sharing

## 🔐 Authentication Flow

### User Login
- Regular users → Redirected to homepage
- Admin users → Redirected to `/admin/dashboard`

### Protected Routes
- Admin routes require admin role
- Checkout requires user authentication
- API endpoints use JWT tokens

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get orders (user's orders or all for admin)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Banners
- `GET /api/banners` - Get all banners
- `POST /api/banners` - Create banner (Admin)
- `PUT /api/banners/:id` - Update banner (Admin)
- `DELETE /api/banners/:id` - Delete banner (Admin)

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics

### Payment
- `POST /api/payment/process` - Process payment (demo)

## 🎨 Styling & Colors

- **Header/Nav:** Blue background (`bg-blue-600`) with white text
- **Primary Buttons:** Green (`bg-green-600`) or Blue (`bg-blue-600`) with white text
- **Secondary Buttons:** Gray (`bg-gray-200`) or Orange
- **Background:** White main, light gray sections (`bg-gray-50`)
- **Alerts:**
  - Success: Green (`bg-green-100`, `text-green-800`)
  - Error: Red (`bg-red-100`, `text-red-800`)
  - Warning: Yellow/Orange (`bg-yellow-100`, `text-yellow-800`)

## 📱 Responsive Design

- **Desktop (PC):** 5 products per row (New Arrivals, Featured)
- **Laptop:** 4 products per row
- **Tablet:** 3 products per row
- **Mobile:** 2 products per row, max 4 on mobile view
- **Shop Page:** 3 products per row on desktop, responsive on mobile
- All pages are fully responsive with TailwindCSS breakpoints

## 🔄 Cart & Checkout Flow

1. **Add to Cart:**
   - Product added to cart (stored in localStorage)
   - Sidecart automatically opens
   - Cart icon badge updates with count

2. **Cart Management:**
   - View cart in sidecart or full cart page
   - Update quantities with +/- buttons
   - Remove items
   - View subtotal and total

3. **Checkout:**
   - Fill delivery information
   - Select payment method (COD or Online)
   - Place order
   - Order created in database
   - Stock automatically updated
   - Redirect to order success page

4. **Order Success:**
   - Display order number, status, total
   - Show delivery address
   - List order items
   - Options to continue shopping or go home

## 🚨 Low Stock Tracking

- **Threshold:** Products with stock < 10 are considered low stock
- **Admin Dashboard:** Shows low stock alert with product list
- **Product List:** Low stock products highlighted with warning icon
- **Real-time:** Stock updates when orders are placed

## 🛡️ Security Features

- **Password Hashing:** bcryptjs with salt rounds
- **JWT Authentication:** Secure token-based auth
- **Role-based Access:** Admin vs User permissions
- **Input Validation:** Required fields, email validation
- **CORS:** Configured for frontend-backend communication

## 🚀 Deployment

### Backend Deployment

1. **Environment Variables:**
   - Set `MONGODB_URI` to your production MongoDB
   - Set `JWT_SECRET` to a strong secret
   - Set `PORT` (or use default 5000)

2. **Build & Start:**
   ```bash
   npm start
   ```

### Frontend Deployment

1. **Environment Variables:**
   - Set `NEXT_PUBLIC_API_URL` to your backend API URL

2. **Build:**
   ```bash
   npm run build
   ```

3. **Start:**
   ```bash
   npm start
   ```

### Recommended Platforms
- **Backend:** Heroku, Railway, Render, DigitalOcean
- **Frontend:** Vercel, Netlify, Railway
- **Database:** MongoDB Atlas (cloud) or self-hosted

## 📝 Notes

- **No Mongoose:** Backend uses native MongoDB driver
- **No External Animations:** Only TailwindCSS animations
- **React Icons:** Used throughout for icons
- **Demo Payment:** Payment processing is simulated
- **Image URLs:** Currently using placeholder images - replace with actual product images
- **Confirmation Dialogs:** Using browser `confirm()` - can be replaced with a modal library

## 🐛 Troubleshooting

### Backend Issues
- **MongoDB Connection Error:** Check MongoDB is running and URI is correct
- **Port Already in Use:** Change PORT in `.env` or kill process using port 5000
- **JWT Errors:** Ensure JWT_SECRET is set

### Frontend Issues
- **API Connection Error:** Check `NEXT_PUBLIC_API_URL` in `.env.local`
- **Build Errors:** Clear `.next` folder and rebuild
- **Cart Not Persisting:** Check localStorage is enabled in browser

## 📄 License

This project is open source and available for educational purposes.

## 👥 Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Built with ❤️ for PharmaCare E-Pharmacy Management System**

