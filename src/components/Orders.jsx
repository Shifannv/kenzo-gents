import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

function Orders() {
  const { isAuthenticated, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    try {
      const response = await axios.get('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([
        {
          _id: 'ORD001',
          items: [{ name: 'Midnight Elegance Suit', price: 7499, quantity: 1 }],
          total: 7499,
          status: 'Delivered',
          createdAt: new Date().toISOString(),
          deliveryDate: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, navigate, fetchOrders]);



  if (loading) {
    return <div className="orders-container"><p>Loading orders...</p></div>;
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <h1 className="orders-title">My Orders</h1>
        <div className="cart-empty">
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>No orders yet</p>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">My Orders</h1>

      <div className="order-list">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <span className="order-id">Order #{order._id}</span>
              <span className="order-status">{order.status}</span>
            </div>

            <div className="order-details">
              <div className="detail-item">
                <div className="detail-label">Order Date</div>
                <div className="detail-value">
                  {new Date(order.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-label">Total Amount</div>
                <div className="detail-value">₹ {order.total.toLocaleString()}</div>
              </div>

              <div className="detail-item">
                <div className="detail-label">Items</div>
                <div className="detail-value">{order.items.length} item(s)</div>
              </div>

              {order.deliveryDate && (
                <div className="detail-item">
                  <div className="detail-label">Delivery Date</div>
                  <div className="detail-value">
                    {new Date(order.deliveryDate).toLocaleDateString()}
                  </div>
                </div>
              )}
            </div>

            <div className="order-actions">
              <Link to={`/track/${order._id}`} className="track-btn">
                Track Order
              </Link>
              <button
                className="view-btn"
                onClick={() => {
                  alert(`Order Details:\n\n${order.items.map(i => `${i.name} x${i.quantity}`).join('\n')}\n\nTotal: ₹${order.total.toLocaleString()}`);
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
