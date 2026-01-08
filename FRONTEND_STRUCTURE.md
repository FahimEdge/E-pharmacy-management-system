# Frontend Structure Explanation

Complete guide to understanding the PharmaCare frontend codebase structure, architecture, and organization.

## 📁 Directory Structure

```
frontend/
├── app/                    # Next.js 14 App Router
│   ├── admin/             # Admin panel pages
│   ├── shop/              # Shop page
│   ├── product/          # Product details
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout page
│   ├── order-success/     # Order confirmation
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── services/          # Services page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── providers.tsx      # Context providers
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── CategoriesBar.tsx
│   ├── HomePage.tsx
│   ├── ProductCard.tsx
│   └── SideCart.tsx
├── contexts/              # React contexts
│   └── CartContext.tsx
├── lib/                   # Utility functions
│   └── api.ts
├── public/                # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🏗️ Architecture Overview

### Next.js 14 App Router

The project uses **Next.js 14** with the **App Router** architecture:

- **File-based routing:** Each folder in `app/` becomes a route
- **Server Components:** Default (no 'use client')
- **Client Components:** Marked with `'use client'`
- **Layouts:** Shared UI across routes
- **Metadata:** SEO and page information

### Component Hierarchy

```
RootLayout
├── Providers (Auth + Cart)
│   ├── Navbar
│   ├── CategoriesBar
│   ├── Page Content
│   ├── Footer
│   └── SideCart
```

## 📄 Core Files Explained

### `app/layout.tsx`

**Purpose:** Root layout wrapper for all pages

**Key Features:**
- Wraps all pages with providers
- Sets global metadata
- Includes CartProvider and SideCart
- Defines HTML structure

**Code Structure:**
```tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>
          <CartProvider>
            {children}
            <SideCart />
          </CartProvider>
        </Providers>
      </body>
    </html>
  )
}
```

### `app/providers.tsx`

**Purpose:** Authentication context provider

**Features:**
- Manages user authentication state
- Handles login/logout
- Stores JWT token in cookies
- Provides auth context to all components

**Key Functions:**
- `login(token, userData)` - Store token and user
- `logout()` - Clear token and user
- `fetchUser()` - Get current user from API

### `app/page.tsx`

**Purpose:** Homepage component

**Structure:**
```tsx
<Navbar />
<CategoriesBar />
<HomePage />
<Footer />
```

## 🧩 Components Breakdown

### `components/Navbar.tsx`

**Purpose:** Main navigation bar

**Features:**
- Logo/Brand name
- Search bar (redirects to shop with query)
- Navigation links (Home, Services, Shop, Contact)
- Cart icon with badge (item count)
- User authentication display
- Admin link (if admin user)

**State Management:**
- Uses `useAuth()` for user data
- Uses `useCart()` for cart count
- Search query state

**Key Functionality:**
```tsx
const handleSearch = (e) => {
  router.push(`/shop?search=${query}`)
}
```

### `components/Footer.tsx`

**Purpose:** Site footer

**Sections:**
- Company info
- Quick links
- Services list
- Contact information

**Static Content:** No API calls

### `components/CategoriesBar.tsx`

**Purpose:** Category navigation bar

**Features:**
- Fetches categories from API
- Displays horizontal scrollable list
- Links to shop page with category filter
- "All Products" link

**Data Fetching:**
```tsx
useEffect(() => {
  fetchCategories()
}, [])
```

### `components/HomePage.tsx`

**Purpose:** Homepage content

**Sections:**
1. **Hero Banner**
   - Fetches hero banner from API
   - Title, subtitle, CTA button
   - Background image

2. **Services Section**
   - 4 service cards
   - Icons from react-icons
   - Links to shop page

3. **New Arrivals**
   - Latest products (sorted by date)
   - Product cards (5 on desktop)
   - "See More" link

4. **Ad Banners (Double)**
   - Two side-by-side banners
   - Clickable images

5. **Featured Products**
   - Products marked as featured
   - Same layout as new arrivals

6. **Ad Banner (Single)**
   - Full-width banner

7. **Shop With Us**
   - Contact form
   - Name, email, message fields

**Data Fetching:**
```tsx
useEffect(() => {
  fetchBanners()
  fetchServices()
  fetchNewArrivals()
  fetchFeaturedProducts()
}, [])
```

### `components/ProductCard.tsx`

**Purpose:** Reusable product card component

**Props:**
```tsx
interface ProductCardProps {
  product: {
    _id: string
    name: string
    price: number
    image: string
    stock: number
    slug?: string
  }
}
```

**Features:**
- Product image
- Product name (clickable)
- Price display
- Stock status
- "Add to Cart" button
- "Buy Now" button
- Out of stock overlay

**Interactions:**
- Click image/name → Product details page
- Add to Cart → Opens sidecart
- Buy Now → Navigate to product page

### `components/SideCart.tsx`

**Purpose:** Floating shopping cart sidebar

**Features:**
- Opens/closes with overlay
- Shows cart items
- Quantity controls (+/-)
- Remove item button
- Subtotal and total
- Checkout button
- "View Cart" link

**State:**
- Uses `useCart()` context
- `isOpen` state controls visibility

**Styling:**
- Fixed position (right side)
- Slide-in animation
- Overlay backdrop
- Responsive width

## 📱 Pages Explained

### `app/shop/page.tsx`

**Purpose:** Product listing with filters

**Features:**
- Left sidebar filters:
  - Availability (All, In Stock, Out of Stock)
  - Categories (dynamic)
  - Price range (min/max)
  - Sort by (newest, price, name)
- Right product grid:
  - 3 products per row (desktop)
  - Responsive grid
  - Pagination (9 products per page)
- Search results display

**State Management:**
```tsx
const [filters, setFilters] = useState({
  category: 'all',
  availability: 'all',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
  search: ''
})
```

**API Integration:**
```tsx
const response = await getProducts({
  category: filters.category,
  inStock: filters.availability === 'in-stock',
  minPrice: filters.minPrice,
  maxPrice: filters.maxPrice,
  sort: filters.sort,
  search: filters.search,
  page: currentPage,
  limit: 9
})
```

### `app/product/[slug]/page.tsx`

**Purpose:** Product details page

**Features:**
- Large product image
- Product name and price
- Description
- Specifications list
- Stock status
- Quantity selector
- Add to Cart button
- Buy Now button

**Dynamic Routing:**
- Uses `[slug]` for URL parameter
- Fetches product by slug or ID
- Handles both formats

**State:**
```tsx
const [product, setProduct] = useState(null)
const [quantity, setQuantity] = useState(1)
```

### `app/cart/page.tsx`

**Purpose:** Full cart page

**Features:**
- List of all cart items
- Product image, name, price
- Quantity controls
- Remove item
- Order summary sidebar
- Subtotal, shipping, total
- Checkout button

**Empty State:**
- Shows message when cart is empty
- "Continue Shopping" button

### `app/checkout/page.tsx`

**Purpose:** Order placement page

**Layout:**
- Left: Order items
- Middle: Delivery information form
- Right: Payment method selection

**Form Fields:**
- Name, Email, Phone
- Address, City, Zip Code

**Payment Methods:**
- Cash on Delivery (COD)
- Online Payment (demo)

**Process:**
1. Validate form
2. Create order via API
3. Process payment
4. Clear cart
5. Redirect to order success

### `app/order-success/page.tsx`

**Purpose:** Order confirmation page

**Features:**
- Success message
- Order details:
  - Order number
  - Status
  - Total amount
  - Payment method
  - Delivery address
  - Order items
- Action buttons:
  - Continue Shopping
  - Back to Home

**Data Fetching:**
```tsx
const orderId = searchParams.get('id')
const order = await getOrder(orderId)
```

### `app/login/page.tsx` & `app/register/page.tsx`

**Purpose:** Authentication pages

**Features:**
- Form validation
- Error messages
- Redirect after login:
  - Admin → `/admin/dashboard`
  - User → Homepage
  - Or redirect query param

**Registration Validation:**
- Prevents `admin@gmail.com` registration
- Password confirmation
- Email validation

## 🔄 Contexts

### `contexts/CartContext.tsx`

**Purpose:** Global cart state management

**Features:**
- Cart items array
- Add/remove/update items
- Calculate total
- Persist to localStorage
- Sidecart open/close state

**State Structure:**
```tsx
interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  slug?: string
}
```

**Functions:**
- `addToCart(item)` - Add or update item
- `removeFromCart(productId)` - Remove item
- `updateQuantity(productId, quantity)` - Update quantity
- `clearCart()` - Empty cart
- `getTotal()` - Calculate total price

**Persistence:**
- Saves to localStorage on change
- Loads from localStorage on mount

## 🔌 API Integration

### `lib/api.ts`

**Purpose:** Centralized API functions

**Structure:**
```tsx
const API_URL = process.env.NEXT_PUBLIC_API_URL

const api = axios.create({
  baseURL: API_URL
})

// Add token to all requests
api.interceptors.request.use((config) => {
  const token = Cookies.get('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**Exported Functions:**
- `register(data)`
- `login(data)`
- `getCurrentUser()`
- `getProducts(params)`
- `getProduct(id)`
- `getProductBySlug(slug)`
- `getCategories()`
- `getBanners()`
- `getServices()`
- `createOrder(data)`
- `getOrders()`
- `getOrder(id)`
- `processPayment(data)`
- `getDashboardStats()`

## 🎨 Styling

### TailwindCSS Configuration

**File:** `tailwind.config.js`

**Content Sources:**
```js
content: [
  './pages/**/*.{js,ts,jsx,tsx,mdx}',
  './components/**/*.{js,ts,jsx,tsx,mdx}',
  './app/**/*.{js,ts,jsx,tsx,mdx}',
]
```

### Global Styles

**File:** `app/globals.css`

**Includes:**
- Tailwind directives
- Base styles
- Custom CSS (if needed)

### Color Scheme

- **Primary:** Blue (`bg-blue-600`)
- **Success:** Green (`bg-green-600`)
- **Warning:** Yellow/Orange
- **Error:** Red (`bg-red-600`)
- **Background:** White/Gray (`bg-gray-50`)

## 📱 Responsive Design

### Breakpoints

- **Mobile:** `< 640px` (sm)
- **Tablet:** `640px - 1024px` (md, lg)
- **Desktop:** `> 1024px` (xl, 2xl)

### Grid Layouts

**Homepage Products:**
- Desktop: 5 columns (`xl:grid-cols-5`)
- Laptop: 4 columns (`lg:grid-cols-4`)
- Tablet: 3 columns (`md:grid-cols-3`)
- Mobile: 2 columns (`grid-cols-2`)

**Shop Page:**
- Desktop: 3 columns (`lg:grid-cols-3`)
- Tablet: 2 columns (`md:grid-cols-2`)
- Mobile: 1 column (`grid-cols-1`)

## 🔐 Authentication Flow

### Login Process

1. User enters credentials
2. `login()` API call
3. Token stored in cookie
4. User data stored in context
5. Redirect based on role:
   - Admin → `/admin/dashboard`
   - User → Homepage

### Protected Routes

**Admin Routes:**
```tsx
useEffect(() => {
  if (user && user.role !== 'admin') {
    router.push('/')
  }
}, [user])
```

**Checkout Route:**
```tsx
useEffect(() => {
  if (!user) {
    router.push('/login?redirect=/checkout')
  }
}, [user])
```

## 🛒 Cart Flow

### Add to Cart

1. User clicks "Add to Cart"
2. `addToCart()` called with product data
3. Item added/updated in cart state
4. Saved to localStorage
5. Sidecart opens automatically
6. Cart badge updates

### Cart Persistence

- Cart stored in `localStorage`
- Persists across page reloads
- Cleared on order completion

## 🎯 Key Patterns

### Data Fetching

**Pattern:**
```tsx
const [data, setData] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await api.getData()
      setData(response.data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [])
```

### Error Handling

**Pattern:**
```tsx
try {
  await api.call()
} catch (error) {
  console.error('Error:', error)
  // Show user-friendly error message
}
```

### Loading States

**Pattern:**
```tsx
{loading ? (
  <div>Loading...</div>
) : (
  <div>Content</div>
)}
```

## 🚀 Performance Optimizations

### Image Optimization

- Next.js `Image` component
- Automatic optimization
- Lazy loading
- Responsive images

### Code Splitting

- Automatic with Next.js
- Route-based splitting
- Component lazy loading

### Caching

- API responses cached
- Static pages pre-rendered
- ISR for dynamic content

## 📝 Best Practices Used

1. **TypeScript:** Type safety throughout
2. **Component Reusability:** Shared components
3. **Context API:** Global state management
4. **Error Boundaries:** Error handling
5. **Loading States:** User feedback
6. **Responsive Design:** Mobile-first
7. **Accessibility:** Semantic HTML
8. **SEO:** Metadata and structure

---

**Need more details?** Check `BACKEND_STRUCTURE.md` for API integration or `ADMIN_PANEL.md` for admin features!

