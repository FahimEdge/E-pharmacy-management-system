# How to Run Locally

This guide explains how to run the PharmaCare application locally for development.

## 🚀 Quick Start

### Prerequisites Check

Before running, ensure:
- ✅ Backend setup is complete (see `SETUP.md`)
- ✅ Frontend setup is complete (see `SETUP.md`)
- ✅ MongoDB is running (local or Atlas)
- ✅ Environment variables are configured

## 📦 Running the Application

### Option 1: Run Both Servers Separately (Recommended for Development)

#### Terminal 1: Backend Server

```bash
cd backend
npm run dev
```

**Expected Output:**
```
MongoDB Connected
Server running on port 5000
```

**What this does:**
- Starts Express server on port 5000
- Connects to MongoDB
- Enables hot-reload with nodemon
- Watches for file changes and restarts automatically

#### Terminal 2: Frontend Server

```bash
cd frontend
npm run dev
```

**Expected Output:**
```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

**What this does:**
- Starts Next.js development server on port 3000
- Enables hot-reload for React components
- Compiles TypeScript on the fly
- Provides fast refresh for instant updates

### Option 2: Using npm scripts (if configured)

If you have a root-level `package.json` with scripts:

```bash
# Install dependencies in both directories
npm run install:all

# Start both servers concurrently
npm run dev:all
```

## 🌐 Accessing the Application

### Frontend (User Interface)
```
http://localhost:3000
```

**Available Pages:**
- Homepage: `http://localhost:3000`
- Shop: `http://localhost:3000/shop`
- Services: `http://localhost:3000/services`
- Contact: `http://localhost:3000/contact`
- Login: `http://localhost:3000/login`
- Register: `http://localhost:3000/register`
- Cart: `http://localhost:3000/cart`
- Checkout: `http://localhost:3000/checkout`

### Backend API
```
http://localhost:5000/api
```

**API Endpoints:**
- Health Check: `http://localhost:5000/api/health`
- Products: `http://localhost:5000/api/products`
- Categories: `http://localhost:5000/api/categories`
- Auth: `http://localhost:5000/api/auth/login`

### Admin Panel
```
http://localhost:3000/admin/dashboard
```

**Login Credentials:**
- Email: `admin@gmail.com`
- Password: `admin123`

## 🔄 Development Workflow

### Making Changes

#### Backend Changes

1. **Edit files** in `backend/` directory
2. **Save the file**
3. **Nodemon automatically restarts** the server
4. **Changes are live** immediately

**Example:**
```javascript
// backend/routes/products.js
// Make changes and save
// Server restarts automatically
```

#### Frontend Changes

1. **Edit files** in `frontend/` directory
2. **Save the file**
3. **Next.js Fast Refresh** updates the page
4. **Changes appear instantly** in browser

**Example:**
```tsx
// frontend/components/Navbar.tsx
// Make changes and save
// Browser updates automatically
```

### Hot Reload Features

#### Backend (Nodemon)
- Automatically restarts on file changes
- Watches `.js` files in `backend/` directory
- Preserves server state (database connections)

#### Frontend (Next.js Fast Refresh)
- Updates React components without losing state
- Preserves component state during updates
- Shows compilation errors in browser
- TypeScript errors appear in terminal

## 🧪 Testing the Application

### 1. Test Backend API

**Using Browser:**
```
http://localhost:5000/api/health
```

**Using curl:**
```bash
curl http://localhost:5000/api/health
```

**Using Postman/Insomnia:**
- Create GET request to `http://localhost:5000/api/health`
- Should return: `{"status":"OK","message":"PharmaCare API is running"}`

### 2. Test Frontend

1. Open `http://localhost:3000`
2. Check browser console (F12) for errors
3. Verify homepage loads correctly
4. Test navigation links

### 3. Test Authentication

1. Go to `http://localhost:3000/register`
2. Create a new account
3. Login with credentials
4. Verify redirect works correctly

### 4. Test Admin Panel

1. Login with admin credentials
2. Access `http://localhost:3000/admin/dashboard`
3. Verify dashboard loads with statistics
4. Test product management

## 🛠️ Development Commands

### Backend Commands

```bash
cd backend

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# Seed database
npm run seed

# Install dependencies
npm install
```

### Frontend Commands

```bash
cd frontend

# Development mode
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Install dependencies
npm install
```

## 📊 Monitoring Development

### Backend Monitoring

**Check Server Logs:**
- Terminal shows all API requests
- Errors are displayed in terminal
- Database connection status

**Example Logs:**
```
MongoDB Connected
Server running on port 5000
GET /api/products 200 15ms
POST /api/auth/login 200 25ms
```

### Frontend Monitoring

**Browser DevTools:**
- **Console:** JavaScript errors and logs
- **Network:** API requests and responses
- **React DevTools:** Component tree and state
- **Application:** LocalStorage, Cookies, etc.

**Terminal Logs:**
- Compilation status
- TypeScript errors
- Build warnings

## 🔍 Debugging

### Backend Debugging

**Add Console Logs:**
```javascript
// backend/routes/products.js
console.log('Products requested:', req.query);
```

**Use Debugger:**
```javascript
// Add breakpoint
debugger;
// Then use: node --inspect server.js
```

**Check MongoDB:**
```javascript
// Verify database connection
const db = getDB();
const collections = await db.listCollections().toArray();
console.log('Collections:', collections);
```

### Frontend Debugging

**React DevTools:**
- Install [React DevTools Extension](https://react.dev/learn/react-developer-tools)
- Inspect component props and state
- View component hierarchy

**Browser Console:**
```javascript
// Add console logs
console.log('Cart items:', cartItems);

// Check API calls
console.log('API URL:', process.env.NEXT_PUBLIC_API_URL);
```

**Network Tab:**
- Monitor API requests
- Check request/response data
- Verify authentication tokens

## 🗄️ Database Management

### Viewing Data

**Using MongoDB Compass (GUI):**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to: `mongodb://localhost:27017/pharmacare`
3. Browse collections and documents

**Using MongoDB Shell:**
```bash
mongosh pharmacare

# List collections
show collections

# View products
db.products.find().pretty()

# View users
db.users.find().pretty()
```

### Resetting Database

**Clear all data:**
```bash
# MongoDB Shell
use pharmacare
db.dropDatabase()

# Then reseed
cd backend
npm run seed
```

## 🔄 Restarting Servers

### When to Restart

**Backend Restart Needed:**
- Environment variable changes
- New dependencies installed
- Database connection issues
- Port conflicts

**Frontend Restart Needed:**
- Environment variable changes (`.env.local`)
- New dependencies installed
- Next.js configuration changes
- Build cache issues

### How to Restart

**Backend:**
```bash
# Stop: Ctrl+C
# Start: npm run dev
```

**Frontend:**
```bash
# Stop: Ctrl+C
# Clear cache: rm -rf .next
# Start: npm run dev
```

## 🚨 Common Issues While Running

### Issue 1: Port Already in Use

**Solution:**
```bash
# Find process using port
lsof -ti:5000  # or netstat -ano | findstr :5000

# Kill process
kill -9 <PID>  # or taskkill /PID <PID> /F

# Or change port in .env
```

### Issue 2: API Connection Failed

**Check:**
1. Backend is running on port 5000
2. `NEXT_PUBLIC_API_URL` is correct
3. No CORS errors in console
4. Network tab shows failed requests

**Solution:**
```bash
# Verify backend health
curl http://localhost:5000/api/health

# Check frontend env
cat frontend/.env.local
```

### Issue 3: Hot Reload Not Working

**Backend:**
- Check nodemon is installed
- Verify `package.json` has dev script
- Restart server manually

**Frontend:**
- Clear `.next` folder
- Restart dev server
- Check for syntax errors

### Issue 4: Database Connection Lost

**Solution:**
```bash
# Check MongoDB is running
# Restart MongoDB service
# Verify connection string in .env
```

## 📝 Development Best Practices

1. **Keep Both Servers Running:**
   - Use separate terminal windows
   - Don't close terminals while developing

2. **Watch for Errors:**
   - Check terminal logs regularly
   - Monitor browser console
   - Fix errors immediately

3. **Test Frequently:**
   - Test after each major change
   - Verify API endpoints work
   - Check frontend renders correctly

4. **Use Version Control:**
   - Commit working code regularly
   - Don't commit `.env` files
   - Use meaningful commit messages

5. **Clean Up:**
   - Remove console.logs before committing
   - Clear unused imports
   - Keep code organized

## 🎯 Next Steps

After running locally:

1. **Explore the Application:**
   - Browse products
   - Test shopping cart
   - Try admin features

2. **Read Documentation:**
   - `FRONTEND_STRUCTURE.md` - Understand frontend code
   - `BACKEND_STRUCTURE.md` - Understand backend code
   - `ADMIN_PANEL.md` - Learn admin features

3. **Start Developing:**
   - Make your first change
   - Test it locally
   - See it update in real-time

---

**Happy Coding!** 🚀

