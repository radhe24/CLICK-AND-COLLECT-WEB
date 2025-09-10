import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import './PaymentPage.css';

const PaymentPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [deliverySite, setDeliverySite] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const deliveryOptions = [
    { name: 'SELF', image: '/assets/self.png', tax: 0 },
    { name: 'CSE', image: '/assets/cse.png', tax: 10.89 },
    { name: 'ECE', image: '/assets/ece.png', tax: 9.29 },
    { name: 'EEE', image: '/assets/eee.png', tax: 5.28 },
    { name: 'MECH', image: '/assets/mech.png', tax: 8.50 },
    { name: 'CIVIL', image: '/assets/civil.png', tax: 7.20 },
    { name: 'IT', image: '/assets/it.png', tax: 6.80 },
    { name: 'CHEM', image: '/assets/chem.png', tax: 9.10 },
    { name: 'MBA', image: '/assets/MBa.png', tax: 11.50 },
    { name: 'LIBRARY', image: '/assets/library.png', tax: 4.50 },
  ];

  const handlePayment = async () => {
    if (!deliverySite || !roomNumber || !paymentMethod) {
      alert('Please fill all fields');
      return;
    }

    try {
      const selectedOption = deliveryOptions.find(opt => opt.name === deliverySite);
      const tax = selectedOption ? selectedOption.tax : 0;
      const total = getTotalPrice() + tax;

      await addDoc(collection(db, 'orders'), {
        userId: currentUser.uid,
        items: cartItems,
        deliverySite,
        roomNumber,
        paymentMethod,
        tax,
        total,
        status: 'pending',
        timestamp: new Date()
      });

      // Clear the cart after successful order placement
      await clearCart();

      navigate('/accept');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Error placing order. Please try again.');
    }
  };

  return (
    <div className="payment-page">
      <header className="payment-header">
        <button className="back-btn" onClick={() => navigate('/cart')}>
          <span className="material-icons">arrow_back</span>
        </button>
        <h1>Payment</h1>
      </header>

      <div className="delivery-section">
        <h2>Delivery Site</h2>
        <div className="delivery-options">
          {deliveryOptions.map((option) => (
            <div
              key={option.name}
              className={`delivery-option ${deliverySite === option.name ? 'selected' : ''}`}
              onClick={() => setDeliverySite(option.name)}
            >
              <img src={option.image} alt={option.name} />
              <p>{option.name}</p>
              <span>₹{option.tax}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="room-section">
        <h2>Room Number</h2>
        <input
          type="text"
          value={roomNumber}
          onChange={(e) => setRoomNumber(e.target.value)}
          placeholder="Enter room number"
        />
      </div>

      <div className="payment-method-section">
        <h2>Payment Method</h2>
        <div className="payment-methods">
          <label>
            <input
              type="radio"
              value="COD"
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              value="UPI"
              checked={paymentMethod === 'UPI'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI
          </label>
        </div>
      </div>

      <div className="order-summary">
        <h3>Order Summary</h3>
        <p>Items: {cartItems.length}</p>
        <p>Subtotal: ₹{getTotalPrice().toFixed(2)}</p>
        <p>Delivery: ₹{deliveryOptions.find(opt => opt.name === deliverySite)?.tax || 0}</p>
        <p>Total: ₹{(getTotalPrice() + (deliveryOptions.find(opt => opt.name === deliverySite)?.tax || 0)).toFixed(2)}</p>
      </div>

      <button className="pay-now-btn" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
};

export default PaymentPage;
