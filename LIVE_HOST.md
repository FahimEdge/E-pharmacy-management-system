# 🚀 PharmaCare Live Hosting Guide

Complete step-by-step guide to host PharmaCare frontend on Vercel and backend on Digital Ocean.

## 📋 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Prerequisites](#prerequisites)
3. [Part 1: Backend Setup on Digital Ocean](#part-1-backend-setup-on-digital-ocean)
4. [Part 2: Domain Configuration on Namecheap](#part-2-domain-configuration-on-namecheap)
5. [Part 3: Frontend Setup on Vercel](#part-3-frontend-setup-on-vercel)
6. [Part 4: Testing & Verification](#part-4-testing--verification)
7. [Troubleshooting](#troubleshooting)
8. [Maintenance & Updates](#maintenance--updates)

---

## 🏗️ Architecture Overview

### How It Works

```
┌─────────────────┐         HTTPS          ┌──────────────────┐
│                 │                        │                  │
│   Vercel        │ ────────────────────> │  Digital Ocean   │
│   (Frontend)    │    API Requests        │  (Backend API)   │
│                 │                        │                  │
│   - Next.js     │                        │  - Node.js       │
│   - React       │                        │  - Express       │
│   - Admin Panel │                        │  - MongoDB       │
│                 │                        │  - Nginx         │
└─────────────────┘                        └──────────────────┘
     │                                           │
     │                                           │
     └─────────── User Browser ──────────────────┘
```

### Communication Flow

1. **User visits your Vercel frontend** (e.g., `https://your-app.vercel.app`)
2. **Frontend makes API calls** to `https://pharmacareadmin.alif-hossain.me/api`
3. **Nginx on Digital Ocean** receives the request and forwards to Node.js backend
4. **Backend processes** the request and returns data
5. **Frontend displays** the data to the user

### Important Points

- ✅ **Admin panel works perfectly** - It's part of the frontend, so it runs on Vercel
- ✅ **API calls go to your subdomain** - Frontend configured to call `pharmacareadmin.alif-hossain.me`
- ✅ **CORS is configured** - Backend allows requests from your Vercel domain
- ✅ **SSL/HTTPS** - Both frontend and backend use secure connections

### How Admin Panel Works Across Different Domains

**Question:** How does the admin panel work if frontend is on Vercel and backend is on a different domain?

**Answer:** Perfectly! Here's why:

1. **Admin Panel is Frontend Code:**
   - All admin pages (`/admin/dashboard`, `/admin/products`, etc.) are Next.js pages
   - They're part of your frontend codebase
   - They get deployed to Vercel along with the rest of your frontend

2. **API Communication:**
   - When you visit `https://your-app.vercel.app/admin/dashboard`
   - The page loads from Vercel (frontend)
   - The page makes API calls to `https://pharmacareadmin.alif-hossain.me/api/admin/dashboard`
   - Backend processes the request and returns data
   - Frontend displays the data

3. **Authentication Flow:**
   - User logs in on Vercel frontend
   - Frontend sends credentials to `pharmacareadmin.alif-hossain.me/api/auth/login`
   - Backend validates and returns JWT token
   - Frontend stores token in cookies
   - All subsequent API calls include the token in headers
   - Backend validates token and returns data

4. **No Issues:**
   - ✅ CORS allows cross-origin requests
   - ✅ Cookies work across domains (with proper configuration)
   - ✅ JWT tokens work the same way
   - ✅ All admin features work normally

**Example Flow:**
```
User → Vercel Frontend (Admin Dashboard Page)
  ↓
Frontend JavaScript → API Call to pharmacareadmin.alif-hossain.me
  ↓
Backend validates token → Returns data
  ↓
Frontend displays data in admin panel
```

---

## 📦 Prerequisites

Before starting, ensure you have:

- [ ] Digital Ocean account with a droplet created
- [ ] Namecheap account with domain `alif-hossain.me`
- [ ] Vercel account (free tier works)
- [ ] MongoDB Atlas account (or MongoDB on your droplet)
- [ ] SSH access to your Digital Ocean droplet
- [ ] Git repository with your code (GitHub recommended)

---

## 🖥️ Part 1: Backend Setup on Digital Ocean

### Step 1.1: Connect to Your Droplet

```bash
# Connect via SSH
ssh root@your_droplet_ip

# Or if you have a non-root user
ssh your_username@your_droplet_ip
```

### Step 1.2: Update System

```bash
# Update package list
sudo apt update
sudo apt upgrade -y

# Install essential tools
sudo apt install -y curl wget git build-essential
```

### Step 1.3: Install Node.js

```bash
# Install Node.js 18.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version   # Should show 9.x.x
```

### Step 1.4: Install MongoDB (Optional - if not using Atlas)

If you're using MongoDB Atlas (cloud), skip this step.

```bash
# Import MongoDB GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt update
sudo apt install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify MongoDB is running
sudo systemctl status mongod
```

### Step 1.5: Install Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```

### Step 1.6: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Verify installation
pm2 --version
```

### Step 1.7: Clone Your Repository

```bash
# Navigate to home directory
cd ~

# Clone your repository (replace with your repo URL)
git clone https://github.com/yourusername/pharmacare-management-system.git

# Navigate to backend
cd pharmacare-management-system/backend
```

### Step 1.8: Install Backend Dependencies

```bash
# Install dependencies
npm install

# If you need to install production dependencies only
npm install --production
```

### Step 1.9: Create Backend Environment File

```bash
# Create .env file
nano .env
```

Add the following content (replace with your actual values):

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database Configuration
# Option 1: MongoDB Atlas (Recommended)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmacare?retryWrites=true&w=majority

# Option 2: Local MongoDB (if installed on droplet)
# MONGODB_URI=mongodb://localhost:27017/pharmacare

# Security - Generate a strong secret
# Run: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_use_random_string

# Optional: CORS allowed origins (comma-separated)
# If not set, all origins are allowed in production
# ALLOWED_ORIGINS=https://your-app.vercel.app,https://*.vercel.app
```

**Generate a secure JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Save and exit (Ctrl+X, then Y, then Enter).

### Step 1.10: Test Backend Locally

```bash
# Test if backend starts
npm start

# If it works, stop it (Ctrl+C)
# We'll use PM2 to run it permanently
```

### Step 1.11: Start Backend with PM2

```bash
# Start the application
pm2 start server.js --name pharmacare-backend

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
# Follow the command it outputs (usually something like: sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u your_username --hp /home/your_username)

# Check status
pm2 status
pm2 logs pharmacare-backend
```

### Step 1.12: Configure Firewall

```bash
# Allow SSH (if not already allowed)
sudo ufw allow 22/tcp

# Allow HTTP
sudo ufw allow 80/tcp

# Allow HTTPS
sudo ufw allow 443/tcp

# Allow backend port (optional, only if accessing directly)
sudo ufw allow 5000/tcp

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

---

## 🌐 Part 2: Domain Configuration on Namecheap

### Step 2.1: Configure DNS Records

1. **Log in to Namecheap**
2. **Go to Domain List** → Click **Manage** on `alif-hossain.me`
3. **Go to Advanced DNS** tab
4. **Add/Edit A Record:**

   ```
   Type: A Record
   Host: pharmacareadmin
   Value: YOUR_DROPLET_IP_ADDRESS
   TTL: Automatic (or 30 min)
   ```

5. **Save changes**

### Step 2.2: Wait for DNS Propagation

DNS changes can take 5 minutes to 48 hours. Usually it's within 30 minutes.

**Check DNS propagation:**
```bash
# From your local machine
nslookup pharmacareadmin.alif-hossain.me

# Or use online tools:
# - https://dnschecker.org
# - https://www.whatsmydns.net
```

---

## 🔒 Part 3: SSL Certificate Setup (Let's Encrypt)

### Step 3.1: Install Certbot

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx
```

### Step 3.2: Configure Nginx for Your Domain

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/pharmacare-backend
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name pharmacareadmin.alif-hossain.me;

    # Redirect HTTP to HTTPS (will be added after SSL setup)
    # return 301 https://$server_name$request_uri;

    # For now, proxy to backend
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Save and exit.

### Step 3.3: Enable the Site

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/pharmacare-backend /etc/nginx/sites-enabled/

# Remove default site (optional)
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx
```

### Step 3.4: Obtain SSL Certificate

```bash
# Get SSL certificate
sudo certbot --nginx -d pharmacareadmin.alif-hossain.me

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose whether to redirect HTTP to HTTPS (recommended: Yes)
```

### Step 3.5: Update Nginx Configuration for HTTPS

Certbot should have automatically updated your config. Verify it:

```bash
sudo nano /etc/nginx/sites-available/pharmacare-backend
```

It should look like this:

```nginx
server {
    listen 80;
    server_name pharmacareadmin.alif-hossain.me;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name pharmacareadmin.alif-hossain.me;

    ssl_certificate /etc/letsencrypt/live/pharmacareadmin.alif-hossain.me/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pharmacareadmin.alif-hossain.me/privkey.pem;

    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 3.6: Test and Reload Nginx

```bash
# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### Step 3.7: Setup Auto-Renewal for SSL

```bash
# Test renewal
sudo certbot renew --dry-run

# Certbot automatically sets up renewal, but verify:
sudo systemctl status certbot.timer
```

---

## 🎨 Part 4: Frontend Setup on Vercel

### Step 4.1: Prepare Frontend for Production

Before deploying, ensure your frontend is ready:

1. **Check `frontend/.env.local`** (for local testing only - Vercel uses its own env vars)
2. **Build locally to test:**
   ```bash
   cd frontend
   npm run build
   ```

### Step 4.2: Push Code to GitHub

```bash
# If not already done, initialize git and push
cd pharmacare-management-system
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

### Step 4.3: Deploy to Vercel

1. **Go to [Vercel](https://vercel.com)** and sign in
2. **Click "Add New Project"**
3. **Import your GitHub repository**
4. **Configure Project:**
   - **Framework Preset:** Next.js
   - **Root Directory:** `frontend` (IMPORTANT!)
   - **Build Command:** `npm run build` (or leave default)
   - **Output Directory:** `.next` (or leave default)
   - **Install Command:** `npm install`

5. **Environment Variables:**
   Click "Environment Variables" and add:
   ```
   Name: NEXT_PUBLIC_API_URL
   Value: https://pharmacareadmin.alif-hossain.me/api
   ```
   
   **Important:** 
   - Make sure to add it for **Production**, **Preview**, and **Development** environments
   - The variable name MUST start with `NEXT_PUBLIC_` to be accessible in the browser

6. **Click "Deploy"**
   
   Vercel will:
   - Install dependencies
   - Build your Next.js app
   - Deploy to a URL like `https://pharmacare-xyz123.vercel.app`

### Step 4.4: Verify Deployment

- Wait for deployment to complete
- Visit your Vercel URL (e.g., `https://your-app.vercel.app`)
- Check browser console for any errors
- Test API connection

---

## 🔧 Part 5: Backend CORS Configuration

### Step 5.1: CORS is Already Configured

The backend CORS is already configured in `server.js` to allow all origins in production mode. This means:

- ✅ **Production mode:** Allows requests from any origin (including your Vercel domain)
- ✅ **Development mode:** Only allows `http://localhost:3000`

**Current Configuration:**
- When `NODE_ENV=production`, all origins are allowed
- This is perfect for Vercel deployments which may have multiple preview URLs

### Step 5.2: Optional - Restrict CORS for Better Security

If you want to restrict CORS to only your Vercel domain (more secure):

1. **Get your Vercel domain** after deployment (e.g., `https://pharmacare-xyz.vercel.app`)

2. **Edit server.js:**
   ```bash
   cd ~/pharmacare-management-system/backend
   nano server.js
   ```

3. **Update the CORS configuration:**
   ```javascript
   const corsOptions = {
     origin: [
       'https://your-actual-vercel-app.vercel.app',  // Your main Vercel URL
       'https://*.vercel.app',                        // All Vercel preview deployments
       'http://localhost:3000',                       // Local development
     ],
     credentials: true,
     optionsSuccessStatus: 200
   };
   ```

4. **Restart backend:**
   ```bash
   pm2 restart pharmacare-backend
   pm2 logs pharmacare-backend
   ```

**Note:** The current setup (allowing all origins in production) works fine and is easier to manage, especially with Vercel's preview deployments.

---

## ✅ Part 6: Testing & Verification

### Step 6.1: Test Backend API

```bash
# From your local machine or browser
curl https://pharmacareadmin.alif-hossain.me/api/health

# Should return:
# {"status":"OK","message":"PharmaCare API is running"}
```

### Step 6.2: Test Frontend

1. Visit your Vercel URL
2. Open browser DevTools (F12)
3. Go to Network tab
4. Try to login or browse products
5. Check if API calls are going to `pharmacareadmin.alif-hossain.me`

### Step 6.3: Test Admin Panel

1. Login as admin on your Vercel frontend
2. Navigate to `/admin/dashboard`
3. Verify all admin features work:
   - Dashboard loads
   - Products management
   - Orders management
   - Users management
   - Categories management
   - Banners management

### Step 6.4: Common Issues Check

```bash
# Check if backend is running
pm2 status

# Check backend logs
pm2 logs pharmacare-backend

# Check Nginx status
sudo systemctl status nginx

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Check if port 5000 is listening
sudo netstat -tlnp | grep 5000
```

---

## 🐛 Troubleshooting

### Issue 1: Backend Not Accessible

**Symptoms:** Cannot reach `https://pharmacareadmin.alif-hossain.me`

**Solutions:**
```bash
# Check if backend is running
pm2 status

# Check if Nginx is running
sudo systemctl status nginx

# Check Nginx configuration
sudo nginx -t

# Check firewall
sudo ufw status

# Test backend directly
curl http://localhost:5000/api/health
```

### Issue 2: CORS Errors

**Symptoms:** Browser console shows CORS errors

**Solutions:**
1. Update CORS in `server.js` to include your Vercel domain
2. Restart backend: `pm2 restart pharmacare-backend`
3. Clear browser cache
4. Check browser console for exact error

### Issue 3: SSL Certificate Issues

**Symptoms:** Browser shows "Not Secure" or SSL errors

**Solutions:**
```bash
# Check certificate
sudo certbot certificates

# Renew certificate manually
sudo certbot renew

# Check Nginx SSL configuration
sudo nginx -t
sudo systemctl reload nginx
```

### Issue 4: Database Connection Errors

**Symptoms:** Backend logs show MongoDB connection errors

**Solutions:**
```bash
# Check MongoDB connection string in .env
cat .env | grep MONGODB_URI

# Test MongoDB connection
# For Atlas: Check IP whitelist
# For local: Check if MongoDB is running
sudo systemctl status mongod

# Check backend logs
pm2 logs pharmacare-backend
```

### Issue 5: 502 Bad Gateway

**Symptoms:** Nginx returns 502 error

**Solutions:**
```bash
# Check if backend is running
pm2 status

# Check backend logs
pm2 logs pharmacare-backend

# Restart backend
pm2 restart pharmacare-backend

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log
```

### Issue 6: Environment Variables Not Working

**Symptoms:** Backend uses wrong values or defaults

**Solutions:**
```bash
# Check .env file exists
ls -la .env

# Check .env content (be careful, contains secrets)
cat .env

# Restart PM2 to reload environment
pm2 restart pharmacare-backend --update-env

# Check if variables are loaded
pm2 logs pharmacare-backend | grep PORT
```

---

## 🔄 Maintenance & Updates

### Updating Backend Code

```bash
# SSH into droplet
ssh root@your_droplet_ip

# Navigate to project
cd ~/pharmacare-management-system

# Pull latest changes
git pull origin main

# Navigate to backend
cd backend

# Install new dependencies (if any)
npm install

# Restart backend
pm2 restart pharmacare-backend

# Check status
pm2 status
pm2 logs pharmacare-backend
```

### Updating Frontend Code

1. Push changes to GitHub
2. Vercel automatically detects changes and redeploys
3. Or manually trigger deployment in Vercel dashboard

### Monitoring Backend

```bash
# View real-time logs
pm2 logs pharmacare-backend

# View PM2 dashboard
pm2 monit

# Check resource usage
pm2 status
```

### Backup Strategy

```bash
# Backup MongoDB (if local)
mongodump --out /backup/pharmacare-$(date +%Y%m%d)

# Backup code
cd ~
tar -czf pharmacare-backup-$(date +%Y%m%d).tar.gz pharmacare-management-system/
```

---

## 📝 Quick Reference Commands

### Backend Management

```bash
# Start backend
pm2 start server.js --name pharmacare-backend

# Stop backend
pm2 stop pharmacare-backend

# Restart backend
pm2 restart pharmacare-backend

# View logs
pm2 logs pharmacare-backend

# View status
pm2 status

# Delete from PM2
pm2 delete pharmacare-backend
```

### Nginx Management

```bash
# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx

# Restart Nginx
sudo systemctl restart nginx

# View error logs
sudo tail -f /var/log/nginx/error.log

# View access logs
sudo tail -f /var/log/nginx/access.log
```

### SSL Certificate

```bash
# Renew certificate
sudo certbot renew

# Test renewal
sudo certbot renew --dry-run

# View certificates
sudo certbot certificates
```

---

## 🔐 Security Checklist

- [ ] Strong JWT_SECRET (32+ characters, random)
- [ ] MongoDB credentials are secure
- [ ] Firewall configured (UFW)
- [ ] SSL certificate installed and auto-renewing
- [ ] Environment variables not committed to git
- [ ] CORS configured properly (not allowing all origins in production)
- [ ] Regular system updates: `sudo apt update && sudo apt upgrade`
- [ ] PM2 process manager running
- [ ] Nginx configured securely
- [ ] Backend running on localhost (not exposed directly)

---

## 📞 Support & Resources

### Useful Links

- **Vercel Docs:** https://vercel.com/docs
- **Digital Ocean Docs:** https://docs.digitalocean.com
- **Nginx Docs:** https://nginx.org/en/docs/
- **PM2 Docs:** https://pm2.keymetrics.io/docs
- **Let's Encrypt:** https://letsencrypt.org/docs/

### Common Ports

- **22:** SSH
- **80:** HTTP
- **443:** HTTPS
- **5000:** Backend (internal, proxied by Nginx)
- **27017:** MongoDB (if local)

---

## ✅ Final Checklist

Before going live, verify:

- [ ] Backend accessible at `https://pharmacareadmin.alif-hossain.me/api/health`
- [ ] Frontend deployed on Vercel
- [ ] Frontend environment variable `NEXT_PUBLIC_API_URL` set correctly
- [ ] CORS configured to allow Vercel domain
- [ ] SSL certificate working (green lock in browser)
- [ ] Admin panel accessible and functional
- [ ] User registration/login works
- [ ] Products can be viewed
- [ ] Orders can be placed
- [ ] Admin can manage all features
- [ ] PM2 auto-start configured
- [ ] SSL auto-renewal configured
- [ ] Firewall configured
- [ ] Backups scheduled (optional but recommended)

---

**🎉 Congratulations! Your PharmaCare application is now live!**

For any issues, refer to the Troubleshooting section or check the logs.

