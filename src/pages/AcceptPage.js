import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AcceptPage.css';

const AcceptPage = () => {
  const navigate = useNavigate();

  return (
    <div className="accept-page">
      <div className="accept-content">
        <div className="checkmark">
          <span className="material-icons">check_circle</span>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p>Your order has been received and is being prepared.</p>
        <p>You will receive a notification when your order is ready for pickup.</p>
        <button className="home-btn" onClick={() => navigate('/home')}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default AcceptPage;
