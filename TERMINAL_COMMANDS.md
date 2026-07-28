# 🚀 QUICK START - Terminal Commands

## 1️⃣ Install All Dependencies

### In VS Code Terminal (from project root):

```bash
npm install
cd backend
npm install
cd ..
```

## 2️⃣ Install MongoDB (if not already installed)

### Windows - Download & Install:
1. Visit: https://www.mongodb.com/try/download/community
2. Download Windows installer
3. Install with default settings
4. Verify: Open Command Prompt and type `mongod`

### Mac - Using Homebrew:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux - Ubuntu/Debian:
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### Alternative: Use MongoDB Atlas (Cloud)
1. Sign up: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `backend/.env`: `MONGODB_URI=your-atlas-connection-string`

## 3️⃣ Start Development Server

### Terminal 1 - React Frontend:
```bash
npm start
```
- This opens http://localhost:3000
- Watches for code changes

### Terminal 2 - Node Backend:
```bash
cd backend
npx nodemon server.js
```
- Backend runs on http://localhost:5000
- Auto-restarts when you save changes

## 4️⃣ Or Run Both Together:

```bash
npm run dev
```
- Requires `concurrently` (already in package.json)

## 📝 Important Files to Know

- **Frontend**: `src/` folder
  - React components in `src/components/`
  - Styling in `src/App.css`

- **Backend**: `backend/` folder
  - API routes in `backend/routes/`
  - Database models in `backend/models/`
  - Main server in `backend/server.js`

## 🔑 First Time Setup

1. Open `backend/.env` and update:
   ```
   MONGODB_URI=mongodb://localhost:27017/kenzo
   JWT_SECRET=your-secret-key-change-this
   OWNER_PHONE=+919895519171
   ```

2. Make sure MongoDB is running

3. Start both servers

4. Open http://localhost:3000

## ✅ Test the App

1. **Sign Up**: Click Login → Sign Up
2. **Add Product**: Click product "Add to Cart"
3. **Checkout**: Click cart → Proceed to Checkout
4. **Track**: View "My Orders" → Track Order

## 🛠️ Useful Terminal Commands

```bash
# Clear npm cache if you get errors
npm cache clean --force

# Install specific package
npm install package-name

# Kill process on port (if occupied)
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>

# View backend logs
cd backend && npm start

# Check if MongoDB is running
mongo --version
mongod --version
```

## 📱 WhatsApp Integration (Optional)

To enable WhatsApp notifications:

1. Sign up at https://www.twilio.com (free trial)
2. Enable WhatsApp Sandbox
3. Update `backend/.env` with Twilio credentials
4. Uncomment code in `backend/routes/orders.js` line ~50

## 🎯 Next Steps

- Add product images to `public/images/` folder
- Update WhatsApp number in components
- Customize colors in `src/App.css`
- Add more products to database

## 🆘 Common Issues

**"Cannot find module"**
→ Run: `npm install` and `cd backend && npm install`

**"MongoDB connection refused"**
→ Start MongoDB: `mongod` (in another terminal)

**"Port already in use"**
→ Kill process on that port (see commands above)

**"CORS error"**
→ Make sure backend is running on port 5000

---

Ready? Start with: `npm start` and `cd backend && npx nodemon server.js` 🚀
