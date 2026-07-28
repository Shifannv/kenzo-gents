import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AI_BOT_NUMBER = '919544531014';
const AI_BOT_MESSAGE = encodeURIComponent('Hello Kenzo AI Assistant! I have a question about my order.');

function TrackOrder() {
  const { orderId } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOrderDetails = useCallback(async () => {
    try {
      const response = await axios.get(`/api/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
      setOrder({
        _id: orderId,
        status: 'In Transit',
        trackingNumber: 'KENZO' + orderId.slice(-6),
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        currentLocation: 'Kozhikode Distribution Center',
        destinationAddress: 'Sample Address, Kerala - 676101',
        timeline: [
          { step: 'Order Confirmed', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), completed: true },
          { step: 'Packed & Shipped', date: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000), completed: true },
          { step: 'In Transit', date: new Date(Date.now() - 12 * 60 * 60 * 1000), completed: true },
          { step: 'Out for Delivery', date: new Date(), completed: false },
          { step: 'Delivered', date: new Date(Date.now() + 24 * 60 * 60 * 1000), completed: false }
        ]
      });
    } finally {
      setLoading(false);
    }
  }, [orderId, token]);

  useEffect(() => {
    fetchOrderDetails();
  }, [fetchOrderDetails]);

  if (loading) {
    return <div className="tracking-container"><p>Loading...</p></div>;
  }

  if (!order) {
    return (
      <div className="tracking-container">
        <h1 className="tracking-title">Order Not Found</h1>
        <button
          className="btn-primary"
          onClick={() => navigate('/orders')}
          style={{ margin: '0 auto', display: 'block' }}
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="tracking-container">
      <h1 className="tracking-title">Track Your Order</h1>

      <div className="tracking-card">
        <div className="tracking-header">
          <div className="tracking-id">Order #{order._id}</div>
          <div className="tracking-status">{order.status}</div>
          <div style={{ fontSize: '12px', color: '#c9a96e', marginTop: '10px' }}>
            Tracking: {order.trackingNumber}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '30px', padding: '20px', background: '#1e1c18', borderRadius: '0' }}>
          <div style={{ fontSize: '13px', color: 'rgba(250,248,244,0.6)', marginBottom: '5px' }}>
            Current Location
          </div>
          <div style={{ fontSize: '16px', color: '#faf8f4', fontWeight: '500' }}>
            {order.currentLocation}
          </div>
        </div>

        <div className="tracking-timeline">
          {order.timeline && order.timeline.map((item, index) => (
            <div
              key={index}
              className={`timeline-item ${!item.completed ? 'inactive' : ''}`}
            >
              <div className="timeline-dot"></div>
              {index < order.timeline.length - 1 && <div className="timeline-line"></div>}

              <div className="timeline-content">
                <div className="timeline-title">{item.step}</div>
                <div className="timeline-time">
                  {new Date(item.date).toLocaleDateString()} at{' '}
                  {new Date(item.date).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-info">
          <div className="info-row">
            <span className="info-label">Order Date:</span>
            <span className="info-value">{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="info-row">
            <span className="info-label">Estimated Delivery:</span>
            <span className="info-value">{new Date(order.estimatedDelivery).toLocaleDateString()}</span>
          </div>

          <div className="info-row">
            <span className="info-label">Destination:</span>
            <span className="info-value">{order.destinationAddress}</span>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
            <p style={{ fontSize: '12px', color: '#c9a96e', marginBottom: '10px' }}>
              🤖 Need instant updates? Chat with Kenzo AI Bot
            </p>
            <a
              href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'block', textAlign: 'center' }}
            >
              Chat with AI Bot
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackOrder;
