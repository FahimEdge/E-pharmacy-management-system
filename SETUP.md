# Project Setup Instructions

This guide will walk you through setting up the PharmaCare E-Pharmacy Management System from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18.0.0 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
  
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`
  
- **MongoDB** (v5.0 or higher)
  - **Option 1:** Local MongoDB installation
    - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
    - Follow installation instructions for your OS
  - **Option 2:** MongoDB Atlas (Cloud - Recommended for beginners)
    - Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
    - Create a free cluster
    - Get your connection string

- **Git** (optional, for version control)
  - Download from [git-scm.com](https://git-scm.com/)

## 🗂️ Project Structure Overview

```
pharmacare-management-system/
├── backend/          # Node.js + Express API
├── frontend/         # Next.js 14 Frontend
└── README.md         # Main documentation
```

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- `express` - Web framework
- `mongodb` - MongoDB native driver
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `multer` - File uploads (if needed)
- `nodemon` - Development server (dev dependency)

### Step 3: Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
# On Windows (PowerShell)
New-Item -Path .env -ItemType File

# On Mac/Linux
touch .env
```

Add the following content to `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmacare
JWT_SECRET=pharmacare_secret_key_change_in_production
```

**For MongoDB Atlas users:**
Replace `MONGODB_URI` with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmacare?retryWrites=true&w=majority
```

**Important:** 
- Replace `username` and `password` with your MongoDB Atlas credentials
- Keep `JWT_SECRET` secure and change it in production
- Never commit `.env` file to version control

### Step 4: Start MongoDB

**Local MongoDB:**
```bash
# On Windows
net start MongoDB

# On Mac (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

**MongoDB Atlas:**
- No action needed, it's cloud-hosted
- Ensure your IP is whitelisted in Atlas dashboard

### Step 5: Seed Database (Optional but Recommended)

This will create:
- Default admin user
- Sample categories
- Sample services
- Sample products

```bash
npm run seed
```

**Expected Output:**
```
Starting seed...
✓ Categories seeded
✓ Services seeded
✓ Products seeded
✓ Admin user created (admin@gmail.com / admin123)

✅ Seed completed successfully!
```

### Step 6: Start Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

**Expected Output:**
```
MongoDB Connected
Server running on port 5000
```

The backend API will be available at: `http://localhost:5000`

### Step 7: Verify Backend is Running

Open your browser or use curl:

```bash
# Browser
http://localhost:5000/api/health

# curl
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "OK",
  "message": "PharmaCare API is running"
}
```

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory

Open a new terminal window and navigate to the frontend:

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- `next` - Next.js framework
- `react` & `react-dom` - React library
- `typescript` - TypeScript support
- `tailwindcss` - CSS framework
- `react-icons` - Icon library
- `axios` - HTTP client
- `js-cookie` - Cookie management

### Step 3: Configure Environment Variables

Create a `.env.local` file in the `frontend` directory:

```bash
# On Windows (PowerShell)
New-Item -Path .env.local -ItemType File

# On Mac/Linux
touch .env.local
```

Add the following content:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Important:**
- The `NEXT_PUBLIC_` prefix is required for Next.js to expose the variable to the browser
- If your backend runs on a different port, update accordingly
- For production, use your production API URL

### Step 4: Start Frontend Development Server

```bash
npm run dev
```

**Expected Output:**
```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

The frontend will be available at: `http://localhost:3000`

### Step 5: Verify Frontend is Running

Open your browser:
```
http://localhost:3000
```

You should see the PharmaCare homepage.

## ✅ Setup Verification Checklist

### Backend Verification
- [ ] MongoDB is running (local or Atlas)
- [ ] Backend server starts without errors
- [ ] Health check endpoint responds: `http://localhost:5000/api/health`
- [ ] Database is seeded (optional)
- [ ] Admin user can be created/login

### Frontend Verification
- [ ] Frontend server starts without errors
- [ ] Homepage loads at `http://localhost:3000`
- [ ] No console errors in browser
- [ ] API connection works (check Network tab)

### Integration Verification
- [ ] Frontend can communicate with backend
- [ ] Login functionality works
- [ ] Products load on shop page
- [ ] Categories appear in navigation

## 🐛 Common Setup Issues

### Issue 1: MongoDB Connection Error

**Error:** `MongoDB connection error: MongoServerError`

**Solutions:**
1. **Local MongoDB:**
   - Ensure MongoDB service is running
   - Check if port 27017 is not blocked
   - Verify MongoDB is installed correctly

2. **MongoDB Atlas:**
   - Check connection string is correct
   - Verify IP address is whitelisted
   - Check username/password are correct
   - Ensure network access is configured

### Issue 2: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
1. Change port in `.env` file:
   ```env
   PORT=5001
   ```
2. Kill the process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:5000 | xargs kill
   ```

### Issue 3: Module Not Found Errors

**Error:** `Cannot find module 'xyz'`

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: Next.js Build Errors

**Error:** TypeScript or build errors

**Solutions:**
1. Clear Next.js cache:
   ```bash
   rm -rf .next
   npm run dev
   ```

2. Check TypeScript configuration:
   ```bash
   # Verify tsconfig.json exists and is valid
   ```

### Issue 5: CORS Errors

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
- Ensure backend CORS is configured (already done in code)
- Check `NEXT_PUBLIC_API_URL` matches backend URL
- Verify backend is running

## 📝 Next Steps

After successful setup:

1. **Read the main README.md** for project overview
2. **Check RUNNING_LOCALLY.md** for development workflow
3. **Review ENVIRONMENT_VARIABLES.md** for all configuration options
4. **Explore ADMIN_PANEL.md** to understand admin features
5. **Read FRONTEND_STRUCTURE.md** and **BACKEND_STRUCTURE.md** for code organization

## 🆘 Getting Help

If you encounter issues not covered here:

1. Check the main README.md troubleshooting section
2. Review error messages carefully
3. Verify all prerequisites are installed
4. Ensure environment variables are set correctly
5. Check that both backend and frontend are running

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

**Setup completed successfully?** Proceed to `RUNNING_LOCALLY.md` to learn how to run and develop the application!

