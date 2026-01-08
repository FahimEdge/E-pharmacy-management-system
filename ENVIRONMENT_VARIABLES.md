# Environment Variables Guide

This document explains all environment variables used in the PharmaCare project and how to configure them.

## 📁 File Locations

### Backend Environment File
**Location:** `backend/.env`

**Create the file:**
```bash
cd backend
touch .env  # Mac/Linux
# or
New-Item -Path .env -ItemType File  # Windows PowerShell
```

### Frontend Environment File
**Location:** `frontend/.env.local`

**Create the file:**
```bash
cd frontend
touch .env.local  # Mac/Linux
# or
New-Item -Path .env.local -ItemType File  # Windows PowerShell
```

## 🔧 Backend Environment Variables

### Required Variables

#### `PORT`
**Description:** Port number for the Express server to listen on.

**Default:** `5000`

**Example:**
```env
PORT=5000
```

**Usage:**
- Change if port 5000 is already in use
- Must match frontend API URL configuration
- Used in: `backend/server.js`

**Production:**
```env
PORT=5000
# Or use process.env.PORT (set by hosting platform)
```

---

#### `MONGODB_URI`
**Description:** MongoDB connection string.

**Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/pharmacare
```

**MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmacare?retryWrites=true&w=majority
```

**Format Breakdown:**
- `mongodb://` or `mongodb+srv://` - Protocol
- `username:password` - Your MongoDB credentials
- `@cluster.mongodb.net` - Your cluster address
- `/pharmacare` - Database name
- `?retryWrites=true&w=majority` - Connection options

**How to Get MongoDB Atlas URI:**
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Go to your cluster
3. Click "Connect"
4. Choose "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your actual password
7. Replace `<dbname>` with `pharmacare`

**Security Notes:**
- Never commit this file to version control
- Use strong passwords
- Whitelist IP addresses in Atlas
- Use environment-specific databases

**Usage:**
- Used in: `backend/config/db.js`
- Required for database connection
- Must be valid MongoDB connection string

---

#### `JWT_SECRET`
**Description:** Secret key for signing JSON Web Tokens.

**Example:**
```env
JWT_SECRET=pharmacare_secret_key_change_in_production
```

**Security Requirements:**
- **Minimum 32 characters** (recommended)
- Use random, complex strings
- Different for each environment
- Never share or commit to version control

**Generate Secure Secret:**
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -hex 32
```

**Production Example:**
```env
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

**Usage:**
- Used in: `backend/routes/auth.js`, `backend/middleware/auth.js`
- Required for token generation and verification
- Changing this invalidates all existing tokens

**What Happens if Changed:**
- All logged-in users will be logged out
- Existing tokens become invalid
- Users must login again

---

### Optional Variables

#### `NODE_ENV`
**Description:** Environment mode (development, production, test).

**Example:**
```env
NODE_ENV=development
```

**Values:**
- `development` - Development mode (default)
- `production` - Production mode
- `test` - Testing mode

**Usage:**
- Affects error handling
- Controls logging verbosity
- Used for conditional logic

---

## 🎨 Frontend Environment Variables

### Required Variables

#### `NEXT_PUBLIC_API_URL`
**Description:** Backend API base URL.

**Local Development:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Production:**
```env
NEXT_PUBLIC_API_URL=https://api.pharmacare.com/api
```

**Important Notes:**
- **Must start with `NEXT_PUBLIC_`** prefix
- This makes the variable accessible in the browser
- Without prefix, variable is only available server-side
- Must include `/api` at the end

**Format:**
```
http://localhost:5000/api
https://your-domain.com/api
```

**Usage:**
- Used in: `frontend/lib/api.ts`
- All API calls use this base URL
- Must match backend server URL

**How to Find Your Backend URL:**
1. Check backend `.env` file for `PORT`
2. If local: `http://localhost:PORT/api`
3. If deployed: Use your deployment URL + `/api`

---

### Optional Variables

#### `NEXT_PUBLIC_APP_NAME`
**Description:** Application name (if you want to customize).

**Example:**
```env
NEXT_PUBLIC_APP_NAME=PharmaCare
```

**Usage:**
- Can be used in metadata
- Displayed in browser title
- Used in components

---

## 📋 Complete Configuration Examples

### Backend `.env` (Local Development)

```env
# Server Configuration
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/pharmacare

# Security
JWT_SECRET=pharmacare_secret_key_change_in_production

# Environment
NODE_ENV=development
```

### Backend `.env` (Production)

```env
# Server Configuration
PORT=5000

# Database Configuration (MongoDB Atlas)
MONGODB_URI=mongodb+srv://admin:secure_password@cluster0.xxxxx.mongodb.net/pharmacare?retryWrites=true&w=majority

# Security (Use strong random string)
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6

# Environment
NODE_ENV=production
```

### Frontend `.env.local` (Local Development)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Frontend `.env.local` (Production)

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.pharmacare.com/api

# Optional: App Name
NEXT_PUBLIC_APP_NAME=PharmaCare
```

## 🔒 Security Best Practices

### 1. Never Commit `.env` Files

**Add to `.gitignore`:**
```gitignore
# Backend
backend/.env
backend/.env.local
backend/.env.production

# Frontend
frontend/.env.local
frontend/.env.production
```

### 2. Use Different Secrets for Each Environment

- **Development:** Simple secrets (for local testing)
- **Staging:** Medium complexity
- **Production:** Strong, randomly generated secrets

### 3. Rotate Secrets Regularly

- Change `JWT_SECRET` periodically
- Update database passwords
- Revoke old API keys

### 4. Use Environment-Specific Files

**Backend:**
- `.env` - Local development
- `.env.production` - Production
- `.env.staging` - Staging

**Frontend:**
- `.env.local` - Local development
- `.env.production` - Production
- `.env.staging` - Staging

### 5. Limit Access to Secrets

- Only share with trusted team members
- Use secret management tools (AWS Secrets Manager, etc.)
- Don't store in code comments
- Don't send via email/chat

## 🧪 Testing Environment Variables

### Backend Testing

**Check if variables are loaded:**
```javascript
// backend/server.js
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Not Set');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'Not Set');
```

**Verify database connection:**
```bash
# Test MongoDB connection
mongosh "mongodb://localhost:27017/pharmacare"
```

### Frontend Testing

**Check if variables are loaded:**
```typescript
// frontend/app/page.tsx (temporary)
console.log('API URL:', process.env.NEXT_PUBLIC_API_URL);
```

**Test API connection:**
```bash
# In browser console
fetch(process.env.NEXT_PUBLIC_API_URL + '/health')
  .then(r => r.json())
  .then(console.log);
```

## 🐛 Troubleshooting

### Issue 1: Variables Not Loading

**Backend:**
```javascript
// Ensure dotenv is configured
require('dotenv').config(); // At top of server.js
```

**Frontend:**
- Variables must start with `NEXT_PUBLIC_`
- Restart dev server after changing `.env.local`
- Clear `.next` cache: `rm -rf .next`

### Issue 2: Undefined Variables

**Check:**
1. File exists and is in correct location
2. Variable name is spelled correctly
3. No extra spaces around `=`
4. File is not in `.gitignore` (should be)

**Example of correct format:**
```env
PORT=5000
# ✅ Correct

PORT = 5000
# ❌ Wrong (spaces around =)
```

### Issue 3: MongoDB Connection Fails

**Check:**
1. `MONGODB_URI` is correct
2. MongoDB is running (local) or accessible (Atlas)
3. IP is whitelisted (Atlas)
4. Credentials are correct
5. Network connection is active

### Issue 4: API Calls Fail

**Check:**
1. `NEXT_PUBLIC_API_URL` is correct
2. Backend server is running
3. Port matches backend `PORT`
4. CORS is configured
5. No typos in URL

## 📝 Environment Variable Checklist

### Before Starting Development

- [ ] Backend `.env` file created
- [ ] `PORT` set (default: 5000)
- [ ] `MONGODB_URI` configured
- [ ] `JWT_SECRET` set (change from default)
- [ ] Frontend `.env.local` file created
- [ ] `NEXT_PUBLIC_API_URL` matches backend
- [ ] Both files added to `.gitignore`
- [ ] Variables tested and working

### Before Production Deployment

- [ ] All secrets changed from defaults
- [ ] Strong `JWT_SECRET` generated
- [ ] Production MongoDB URI configured
- [ ] Production API URL set
- [ ] Environment files not committed
- [ ] Secrets stored securely
- [ ] Access limited to authorized personnel

## 🔄 Updating Environment Variables

### During Development

1. **Edit the `.env` file**
2. **Save changes**
3. **Restart the server** (backend/frontend)
4. **Test the changes**

### In Production

1. **Update environment variables** in hosting platform
2. **Restart application**
3. **Verify changes** work correctly
4. **Monitor for errors**

---

**Need help?** Check the main `README.md` or `SETUP.md` for more information!

