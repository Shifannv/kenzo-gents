# Kenzo - Gents Fashion E-Commerce Platform

Full-stack React + Node.js e-commerce application with login, cart, order tracking, and WhatsApp integration.

## 📋 Features

- ✅ User Authentication (Login/Register)
- ✅ Product Catalog
- ✅ Shopping Cart
- ✅ Order Management
- ✅ Real-time Order Tracking with Timeline
- ✅ WhatsApp Notifications for Owner
- ✅ Responsive Design
- ✅ Beautiful Gold & Dark Theme

## 🔧 Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- React Toastify
- CSS3

### Backend
- Node.js + Express
- MongoDB
- JWT Authentication
- Bcrypt (Password Hashing)
- Twilio (WhatsApp Integration)

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Install Frontend Dependencies

```bash
cd path/to/kenzo
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Setup Environment Variables

Create `.env` file in `backend` folder:

```env
MONGODB_URI=mongodb://localhost:27017/kenzo
JWT_SECRET=your-secure-secret-key-here
PORT=5000
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE=+1234567890
OWNER_PHONE=+919895519171
```

### Step 4: Start MongoDB

```bash
# If MongoDB is installed locally
mongod

# Or use MongoDB Atlas (cloud) - update MONGODB_URI in .env
```

### Step 5: Start the Application

**Option A: Run separately (2 terminals)**

Terminal 1 - Backend:
```bash
cd backend
npm start
# or with auto-restart: npx nodemon server.js
```

Terminal 2 - Frontend:
```bash
npm start
```

**Option B: Run both together (requires concurrently)**

```bash
npm run dev
```

## 📱 Usage

### Create Account
1. Click "Login" button
2. Click "Sign Up"
3. Fill in details (Name, Email, Phone, Password)
4. Create account

### Shopping
1. Browse products on home page
2. Click "Add to Cart"
3. Click cart icon to view cart
4. Adjust quantities
5. Click "Proceed to Checkout"

### Orders
1. After checkout, order is confirmed
2. Go to "My Orders" to see all orders
3. Click "Track Order" to see real-time tracking
4. Status updates: Pending → Confirmed → Packed → Shipped → In Transit → Out for Delivery → Delivered

## 🔐 Backend API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/profile` - Get user profile (requires auth)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)

### Orders
- `GET /api/orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get order details (requires auth)
- `POST /api/orders` - Create new order (requires auth)
- `POST /api/orders/notify-owner` - Send WhatsApp notification
- `PATCH /api/orders/:id/status` - Update order status

### Cart
- `GET /api/cart` - Get cart (requires auth)
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/cart/clear` - Clear entire cart

## 🔗 WhatsApp Integration Setup

To enable WhatsApp notifications when orders are placed:

1. **Get Twilio Account**
   - Sign up at https://www.twilio.com
   - Get your Account SID and Auth Token

2. **Enable WhatsApp Sandbox**
   - Go to Twilio Console → WhatsApp Sandbox
   - Follow setup instructions
   - Add your phone number

3. **Update .env File**
   ```
   TWILIO_ACCOUNT_SID=your_sid
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_PHONE=+1234567890
   OWNER_PHONE=+919895519171
   ```

4. **Uncomment in backend/routes/orders.js**
   ```javascript
   // Uncomment these lines in notify-owner route
   const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
   await twilio.messages.create({...})
   ```

## 📂 Project Structure

```
kenzo/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Collection.jsx
│   │   ├── Login.jsx
│   │   ├── Cart.jsx
│   │   ├── Orders.jsx
│   │   └── TrackOrder.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── cart.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── .env
├── public/
│   └── index.html
└── package.json
```

## 🌐 Deployment

### Deploy Backend (Heroku/Render)
```bash
cd backend
git init
heroku create your-app-name
git push heroku main
```

### Deploy Frontend (Vercel/Netlify)
```bash
npm run build
# Follow deployment platform instructions
```

## 🎨 Customization

### Colors
Edit `src/App.css` - :root variables:
```css
:root {
  --gold: #c9a96e;
  --cream: #faf8f4;
  --dark: #0d0d0b;
}
```

### WhatsApp Number
Update in:
- `Navigation.jsx`
- `TrackOrder.jsx`
- `.env` (OWNER_PHONE)

### Shop Info
Edit in:
- `Navigation.jsx` (logo)
- `Hero.jsx` (tagline)
- `backend/.env` (owner details)

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

**MongoDB Connection Error:**
- Check MongoDB is running
- Verify connection string in .env
- Use MongoDB Atlas for cloud: `mongodb+srv://user:password@cluster.mongodb.net/kenzo`

**CORS Error:**
- Check backend is running on port 5000
- Verify proxy in frontend package.json

## 📞 Support

For WhatsApp issues or orders:
- Owner: +919895519171
- Email: support@kenzo.com

## 📝 License

MIT License - feel free to use and modify

---

**Ready to run!** 🚀

```bash
npm start  # Frontend at http://localhost:3000
# In another terminal:
cd backend && npm start  # Backend at http://localhost:5000
```
