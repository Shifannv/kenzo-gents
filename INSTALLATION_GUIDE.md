# 📚 Complete Installation & Setup Guide

## What Was Created?

Your Kenzo fashion store now has:

✅ **React Frontend** - Modern e-commerce UI with:
- Product catalog
- Shopping cart
- User authentication (Login/Register)
- Order management
- Real-time order tracking
- Beautiful gold & dark theme UI

✅ **Node.js Backend** - Full API with:
- User authentication & JWT
- Product management
- Order processing
- Cart management
- WhatsApp notifications for owner

✅ **MongoDB Database** - Data storage for:
- Users
- Products
- Orders
- Cart data

---

## 🎯 Step-by-Step Installation

### STEP 1: Open Terminal in VS Code

1. Open your project in VS Code
2. Press `Ctrl + ~` (or View → Terminal)
3. You should be in folder: `d:\Edits & work folder\VSC\projects\kenzo`

### STEP 2: Install Frontend & Backend Dependencies

Copy-paste this in terminal:

```bash
npm install
```

Wait for it to finish (this installs frontend packages).

Then:

```bash
cd backend
npm install
cd ..
```

This installs backend packages.

### STEP 3: Install MongoDB

Choose ONE option:

**Option A - Local Installation (Recommended for Learning)**

1. Download: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Windows: Start → Services → MongoDB → Right-click → Start
4. Or Open Command Prompt separately and run: `mongod`

**Option B - Cloud (MongoDB Atlas)**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a free cluster
4. Get connection string
5. Copy the string
6. Open `backend/.env`
7. Replace: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kenzo`

### STEP 4: Configure Backend

1. Go to `backend` folder
2. Open `.env` file
3. Check these values:

```env
MONGODB_URI=mongodb://localhost:27017/kenzo
JWT_SECRET=your-secret-key-change-this
PORT=5000
OWNER_PHONE=+919895519171
```

✅ Save the file

### STEP 5: Start the Application

You need 2 terminal windows/tabs:

**Terminal 1 - React Frontend:**
```bash
npm start
```
- Waits a few seconds
- Opens browser at http://localhost:3000
- Keep this running

**Terminal 2 - Node Backend:**
```bash
cd backend
npm start
```
- Shows: "Server running on port 5000"
- Keep this running

### 🎉 Success!

If both show "running", you're good! Open http://localhost:3000

---

## 🧪 Test Your Setup

### Create an Account:

1. On website, click **Login** button
2. Click **Sign Up**
3. Fill in:
   - Name: Your Name
   - Email: test@example.com
   - Phone: +91XXXXXXXXXX
   - Password: password123
4. Click **Sign Up**

### Add Product to Cart:

1. You're on home page with products
2. Click **Add to Cart** on any product
3. See cart count increase (top right)

### Checkout:

1. Click cart icon 🛒 (top right)
2. See your items
3. Click **Proceed to Checkout**
4. Order confirmed! ✅

### Track Order:

1. Click **My Orders** (top right)
2. See your order
3. Click **Track Order**
4. See timeline & shipping updates

---

## 🔧 File Structure Explained

```
kenzo/
│
├── src/                    ← React code (Frontend)
│   ├── components/         ← All React components
│   │   ├── Navigation.jsx  ← Top bar with login/cart
│   │   ├── Hero.jsx        ← Hero section
│   │   ├── Collection.jsx  ← Product grid
│   │   ├── Login.jsx       ← Login page
│   │   ├── Cart.jsx        ← Shopping cart page
│   │   ├── Orders.jsx      ← My orders page
│   │   └── TrackOrder.jsx  ← Order tracking page
│   │
│   ├── context/            ← Global state
│   │   ├── AuthContext.jsx ← Login/logout logic
│   │   └── CartContext.jsx ← Cart logic
│   │
│   ├── App.jsx             ← Main component (routes)
│   ├── App.css             ← All styling
│   └── index.js            ← Entry point
│
├── backend/                ← Node.js code (Backend)
│   ├── models/             ← Database schemas
│   │   ├── User.js         ← User model
│   │   ├── Product.js      ← Product model
│   │   └── Order.js        ← Order model
│   │
│   ├── routes/             ← API endpoints
│   │   ├── auth.js         ← Login/Register
│   │   ├── products.js     ← Get products
│   │   ├── orders.js       ← Orders & tracking
│   │   └── cart.js         ← Cart operations
│   │
│   ├── middleware/
│   │   └── auth.js         ← Check JWT token
│   │
│   ├── server.js           ← Main server file
│   ├── .env                ← Environment variables
│   └── package.json        ← Backend dependencies
│
├── public/
│   └── index.html          ← HTML template
│
├── package.json            ← Frontend dependencies
├── SETUP_GUIDE.md          ← Full setup guide
└── TERMINAL_COMMANDS.md    ← Terminal commands
```

---

## 🎨 Customize Your Store

### Change Shop Name:
1. `src/components/Navigation.jsx` → Line 10: "Kenzo"
2. `src/components/Hero.jsx` → Update heading
3. `backend/.env` → OWNER_PHONE

### Change Colors:
1. Open `src/App.css`
2. Edit :root variables (lines 1-20)
   ```css
   --gold: #c9a96e;      /* Gold color */
   --cream: #faf8f4;     /* Light color */
   --dark: #0d0d0b;      /* Dark background */
   ```

### Add Products to Database:

Create file: `backend/seed.js`
```javascript
const Product = require('./models/Product');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/kenzo');

const products = [
  { name: 'Midnight Elegance', price: 2499, category: 'Party Wear' },
  { name: 'Golden Hour', price: 3199, category: 'Wedding' }
];

Product.insertMany(products).then(() => {
  console.log('Products added!');
  process.exit();
});
```

Run: `node backend/seed.js`

---

## 📱 Enable WhatsApp Notifications

When customer places order, owner gets WhatsApp message:

### Setup:

1. Go to: https://www.twilio.com
2. Sign up (free trial included)
3. Get:
   - Account SID
   - Auth Token
4. Enable WhatsApp Sandbox
5. Update `backend/.env`:
   ```env
   TWILIO_ACCOUNT_SID=your_sid
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_PHONE=+1234567890
   OWNER_PHONE=+919895519171
   ```

6. Open `backend/routes/orders.js`
7. Uncomment lines 46-51 (the Twilio code)
8. Save

Now when order is placed → Owner gets WhatsApp! 📱

---

## 🐛 Troubleshooting

### "npm: command not found"
→ Install Node.js from: https://nodejs.org

### "MongoDB connection refused"
→ Start MongoDB:
- Windows: Run `mongod` in Command Prompt
- Mac: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

### "Port 3000 already in use"
→ Open another terminal and run:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### "Cannot find module 'express'"
→ Run: `cd backend && npm install`

### "CORS error"
→ Make sure backend is running on port 5000

### "Login not working"
→ Check MongoDB is running
→ Check .env file is correct

---

## 📊 API Endpoints Quick Reference

**No auth needed:**
- `GET /api/products` → Get all products
- `POST /api/auth/register` → Create account
- `POST /api/auth/login` → Login

**Need auth token:**
- `GET /api/orders` → Get my orders
- `POST /api/orders` → Create order
- `GET /api/cart` → Get cart

---

## 🚀 Deploy to Internet

### Backend (Heroku):
1. Install Heroku CLI
2. `heroku login`
3. `heroku create your-app-name`
4. `git push heroku main`

### Frontend (Vercel):
1. Create Vercel account
2. `npm run build`
3. Deploy `build/` folder

---

## 📞 Need Help?

Check these files:
- `SETUP_GUIDE.md` - Full guide
- `TERMINAL_COMMANDS.md` - All commands
- Backend logs for API errors
- Browser console (F12) for frontend errors

---

## ✅ Checklist

- [ ] Node.js installed
- [ ] MongoDB installed or Atlas set up
- [ ] All packages installed (`npm install`)
- [ ] `.env` file configured
- [ ] Both servers running (port 3000 & 5000)
- [ ] Can sign up & login
- [ ] Can add products to cart
- [ ] Can checkout
- [ ] Can track order

**All checked? You're ready! 🎉**

---

Start with: `npm start` and `cd backend && npm start` ✨
