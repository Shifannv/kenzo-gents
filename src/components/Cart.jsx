import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { isAuthenticated, user, token } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-box" style={{ textAlign: 'center' }}>
          <h2 className="login-title" style={{ marginBottom: '40px' }}>Please Login</h2>
          <p style={{ color: '#c9a96e', marginBottom: '20px' }}>
            You need to login to view your cart
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate('/login')}
            style={{ margin: '0 auto' }}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cartItems,
        total: getCartTotal(),
        shippingAddress: user.address || 'Not provided',
        phoneNumber: user.phone || 'Not provided'
      };

      const response = await axios.post('/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('Order placed successfully! Sending WhatsApp notification...');
      clearCart();

      // Send WhatsApp notification to owner
      await axios.post('/api/orders/notify-owner', {
        orderId: response.data._id,
        customer: user.name,
        phone: user.phone,
        total: getCartTotal()
      });

      setTimeout(() => {
        navigate(`/track/${response.data._id}`);
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error placing order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>
        <div className="cart-empty">
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>Your cart is empty</p>
          <button
            className="btn-primary"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart ({cartItems.length} items)</h1>

      <div className="cart-grid">
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item._id} className="cart-item">
              <div className="cart-item-image">
                {item.image ? (
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : null}
              </div>

              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹ {item.price.toLocaleString()}</div>
                <div style={{ fontSize: '12px', color: '#c9a96e' }}>
                  Qty:
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
                    style={{
                      width: '50px',
                      marginLeft: '8px',
                      padding: '4px',
                      background: '#0d0d0b',
                      border: '1px solid rgba(201,169,110,0.15)',
                      color: '#faf8f4'
                    }}
                  />
                </div>
              </div>

              <button
                className="cart-item-remove"
                onClick={() => {
                  removeFromCart(item._id);
                  toast.success('Item removed from cart');
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹ {getCartTotal().toLocaleString()}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-line">
            <span>Tax</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>₹ {getCartTotal().toLocaleString()}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Proceed to Checkout'}
          </button>

          <button
            className="checkout-btn"
            style={{ background: '#8b6f3e', marginTop: '10px' }}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
