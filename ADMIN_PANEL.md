# Admin Panel Guide

Complete guide to using and understanding the PharmaCare Admin Panel.

## 🎯 Overview

The Admin Panel is a comprehensive management interface for controlling all aspects of the PharmaCare e-pharmacy platform. It provides tools for managing products, categories, banners, orders, and viewing system statistics.

## 🔐 Accessing the Admin Panel

### Login Credentials

**Default Admin Account:**
- **Email:** `admin@gmail.com`
- **Password:** `admin123`

**Important:** Change these credentials in production!

### Login Process

1. Navigate to: `http://localhost:3000/login`
2. Enter admin email and password
3. Click "Login"
4. You'll be automatically redirected to `/admin/dashboard`

### Access Control

- **Admin Role:** Full access to all admin features
- **Regular Users:** Cannot access admin routes (redirected to homepage)
- **Unauthenticated:** Redirected to login page

## 📊 Dashboard

**URL:** `http://localhost:3000/admin/dashboard`

### Overview Statistics

The dashboard displays key metrics:

#### 1. Total Users
- Count of all registered users (excluding admins)
- Updates in real-time
- Icon: Users icon (blue)

#### 2. Total Products
- Count of all products in the database
- Includes all categories
- Icon: Package icon (green)

#### 3. Total Sales
- Sum of all order amounts
- Displayed in currency format ($)
- Updates when orders are placed
- Icon: Dollar sign icon (yellow)

#### 4. Total Orders
- Count of all orders placed
- Includes all statuses
- Icon: Package icon (purple)

### Low Stock Alert

**Location:** Below statistics cards

**Features:**
- Shows products with stock < 10 units
- Displays product name and current stock
- Warning icon (yellow/orange)
- Click to view product details

**Example Display:**
```
⚠️ Low Stock Alert
- Paracetamol 500mg: Stock: 5
- Ibuprofen 200mg: Stock: 8
```

### Quick Links

Four quick access cards:

1. **Manage Products** → `/admin/products`
2. **Manage Categories** → `/admin/categories`
3. **Manage Banners** → `/admin/banners`
4. **Manage Orders** → `/admin/orders`

## 📦 Products Management

**URL:** `http://localhost:3000/admin/products`

### Viewing Products

**Product List Table Shows:**
- Product image (thumbnail)
- Product name
- Category
- Price ($)
- Stock quantity
- Featured status (Yes/No)
- Action buttons (Edit, Delete)

**Features:**
- Low stock products highlighted in red
- Warning icon for stock < 10
- Sortable columns
- Responsive table design

### Adding a New Product

1. Click **"Add Product"** button (top right)
2. Fill in the form:

   **Required Fields:**
   - **Product Name:** e.g., "Aspirin 100mg"
   - **Description:** Product details and usage
   - **Price:** Numeric value (e.g., 9.99)
   - **Stock:** Integer (e.g., 100)
   - **Category:** Select from existing or type new
   - **Image URL:** Full URL to product image

   **Optional Fields:**
   - **Slug:** URL-friendly name (auto-generated if empty)
   - **Featured:** Checkbox to feature on homepage
   - **Specifications:** Key-value pairs (e.g., Dosage, Pack Size)

3. Click **"Save Product"**
4. Product appears in list immediately

**Example Product:**
```
Name: Paracetamol 500mg
Description: Effective pain relief and fever reducer
Price: 5.99
Stock: 100
Category: Pain & Fever
Image: https://example.com/paracetamol.jpg
Featured: ✓
Slug: paracetamol-500mg
```

### Editing a Product

1. Click **Edit** icon (pencil) next to product
2. Form pre-fills with existing data
3. Make changes
4. Click **"Save Product"**
5. Changes reflect immediately

**Common Edits:**
- Update stock quantities
- Change prices
- Toggle featured status
- Update product images
- Modify descriptions

### Deleting a Product

1. Click **Delete** icon (trash) next to product
2. Confirm deletion in dialog
3. Product is permanently removed
4. Cannot be undone

**Warning:** Deleting a product removes it from:
- Product listings
- Search results
- Any pending orders (if applicable)

### Stock Management

**Viewing Stock:**
- Stock column shows current quantity
- Low stock (< 10) highlighted in red
- Warning icon displayed

**Updating Stock:**
1. Edit the product
2. Change stock value
3. Save changes
4. Stock updates immediately

**Best Practices:**
- Update stock after receiving inventory
- Set alerts for low stock items
- Monitor stock levels regularly
- Update when orders are placed (automatic)

### Featured Products

**Purpose:** Display products on homepage "Featured Products" section

**How to Feature:**
1. Edit product
2. Check "Featured Product" checkbox
3. Save

**Featured Products:**
- Appear on homepage
- Shown in "Featured Products" section
- Limited to 8 products (configurable)
- Sorted by creation date

## 🏷️ Categories Management

**URL:** `http://localhost:3000/admin/categories`

### Viewing Categories

**Category List Shows:**
- Category name
- Description
- Action buttons (Edit, Delete)

### Adding a Category

1. Click **"Add Category"** button
2. Fill in form:
   - **Name:** Category name (e.g., "Antibiotic")
   - **Description:** Optional description
3. Click **"Save"**
4. Category appears in:
   - Categories bar (navigation)
   - Shop page filters
   - Product category dropdown

**Default Categories:**
- Antibiotic
- Cardiac
- Diabetic
- Pain & Fever
- Renal & Digestive
- Vitamins & Eye

### Editing a Category

1. Click **Edit** icon
2. Modify name or description
3. Click **"Save"**
4. Changes reflect across the site

**Note:** Changing category name updates all products in that category

### Deleting a Category

1. Click **Delete** icon
2. Confirm deletion
3. Category removed from:
   - Navigation
   - Filters
   - Product listings

**Warning:** Products in deleted category may need reassignment

## 🎨 Banners Management

**URL:** `http://localhost:3000/admin/banners`

### Banner Types

#### 1. Hero Banner
**Location:** Homepage top section
**Purpose:** Main promotional banner

**Configuration:**
- **Title:** Main heading
- **Subtitle:** Supporting text
- **Image:** Background image URL
- **Link:** Optional click destination

**Example:**
```
Title: Welcome to PharmaCare
Subtitle: Your trusted online pharmacy
Image: https://example.com/hero-banner.jpg
Link: /shop
```

#### 2. Ad Banners

**Single Ad Banner:**
- Full-width banner
- Appears below featured products
- Single image

**Double Ad Banners:**
- Two side-by-side banners
- Appears in middle of homepage
- Two images displayed together

**Configuration:**
- **Type:** Select "Ad Banner"
- **Position:** Single or Double
- **Image:** Banner image URL
- **Link:** Click destination (optional)

### Adding a Banner

1. Click **"Add Banner"** button
2. Select banner type:
   - Hero Banner
   - Ad Banner
3. If Ad Banner, select position:
   - Single
   - Double
4. Fill in details:
   - Title (optional for ad banners)
   - Subtitle (optional)
   - Image URL (required)
   - Link (optional)
5. Click **"Save"**
6. Banner appears on homepage

### Editing a Banner

1. Click **Edit** icon
2. Modify fields
3. Click **"Save"**
4. Changes reflect on homepage immediately

### Deleting a Banner

1. Click **Delete** icon
2. Confirm deletion
3. Banner removed from homepage

**Note:** Homepage will use default styling if no banners exist

## 📋 Orders Management

**URL:** `http://localhost:3000/admin/orders`

### Viewing Orders

**Order List Table Shows:**
- Order Number (e.g., ORD-1234567890)
- Customer Name & Email
- Number of Items
- Total Amount ($)
- Order Status (color-coded)
- Order Date
- Status Update Dropdown

### Order Statuses

**Available Statuses:**
1. **Pending** (Yellow)
   - Order just placed
   - Payment not yet confirmed
   - Default status

2. **Processing** (Orange)
   - Order being prepared
   - Items being gathered
   - Payment confirmed

3. **Shipped** (Blue)
   - Order dispatched
   - In transit
   - Tracking available

4. **Completed** (Green)
   - Order delivered
   - Customer received
   - Final status

5. **Cancelled** (Red)
   - Order cancelled
   - Refund processed (if applicable)
   - Stock restored

### Updating Order Status

1. Find the order in the list
2. Use the **Status Dropdown**
3. Select new status
4. Status updates automatically
5. Customer can see status change (if implemented)

**Workflow Example:**
```
Pending → Processing → Shipped → Completed
```

### Order Details

**Information Available:**
- Order number
- Customer delivery information
- Items ordered (name, quantity, price)
- Total amount
- Payment method
- Order date
- Current status

**Viewing Full Details:**
- Click on order (if detail page implemented)
- Or view in table row

## 🔍 Search and Filter

### Products Page
- Search by product name
- Filter by category
- Sort by price, name, date

### Orders Page
- Filter by status
- Sort by date
- Search by order number

## 📱 Responsive Design

The admin panel is fully responsive:

- **Desktop:** Full table view with all columns
- **Tablet:** Condensed view, scrollable tables
- **Mobile:** Stacked layout, touch-friendly buttons

## 🎨 UI Features

### Color Coding

- **Success Actions:** Green buttons
- **Delete Actions:** Red buttons
- **Edit Actions:** Blue buttons
- **Warning Alerts:** Yellow/Orange backgrounds
- **Error Messages:** Red text/backgrounds

### Icons

- **Edit:** Pencil icon
- **Delete:** Trash icon
- **Add:** Plus icon
- **Warning:** Alert triangle icon
- **Statistics:** Various icons (users, package, dollar, etc.)

## 🔐 Security Features

### Authentication
- JWT token-based authentication
- Automatic token refresh
- Session management

### Authorization
- Role-based access control
- Admin-only routes
- Protected API endpoints

### Data Validation
- Input validation on forms
- Required field checks
- Data type validation

## 📊 Best Practices

### Product Management
1. **Regular Updates:**
   - Update stock after inventory
   - Keep prices current
   - Refresh product images

2. **Stock Monitoring:**
   - Check low stock alerts daily
   - Reorder before stock runs out
   - Update stock immediately after receiving

3. **Product Information:**
   - Use clear, descriptive names
   - Include detailed descriptions
   - Add accurate specifications
   - Use high-quality images

### Order Management
1. **Status Updates:**
   - Update status promptly
   - Follow workflow: Pending → Processing → Shipped → Completed
   - Notify customers of status changes

2. **Order Tracking:**
   - Monitor order volume
   - Track popular products
   - Analyze sales trends

### Banner Management
1. **Content:**
   - Use engaging images
   - Clear, concise text
   - Relevant links
   - Regular updates

2. **Performance:**
   - Optimize image sizes
   - Use fast-loading images
   - Test on mobile devices

## 🐛 Troubleshooting

### Can't Access Admin Panel
- **Check:** Are you logged in as admin?
- **Verify:** Email is `admin@gmail.com`
- **Solution:** Logout and login again

### Changes Not Saving
- **Check:** Are you connected to internet?
- **Verify:** Backend server is running
- **Solution:** Check browser console for errors

### Images Not Loading
- **Check:** Image URL is correct and accessible
- **Verify:** URL starts with `http://` or `https://`
- **Solution:** Use absolute URLs, not relative paths

### Low Stock Not Showing
- **Check:** Stock is actually below 10
- **Verify:** Product exists in database
- **Solution:** Refresh dashboard page

## 🚀 Advanced Features

### Bulk Operations
- Select multiple products
- Bulk update stock
- Bulk delete (if implemented)

### Export Data
- Export products to CSV
- Export orders to Excel
- Generate reports

### Analytics
- Sales trends
- Popular products
- Customer statistics
- Revenue reports

---

**Need Help?** Check the main `README.md` or refer to `BACKEND_STRUCTURE.md` for technical details!

