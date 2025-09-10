import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import './HomePage.css';

const HomePage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const categories = [
    { name: 'Breakfast', image: '/assets/idli.png' },
    { name: 'Lunch', image: '/assets/biryani.png' },
    { name: 'Snacks', image: '/assets/samosa.png' },
    { name: 'Drinks', image: '/assets/drinks.png' },
    { name: 'Pastries', image: '/assets/pastry.png' },
  ];

  return (
    <div className="home-page">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome,</h1>
          <h2>{currentUser?.displayName || 'User'}</h2>
        </div>
        <button className="cart-btn" onClick={() => navigate('/cart')}>
          <span className="material-icons">shopping_cart</span>
        </button>
      </div>

      <div className="banner-section">
        <div className="banner-content">
          <h3>Click and Collect</h3>
          <button className="order-now-btn" onClick={() => navigate('/menu/Breakfast')}>
            Order Now
          </button>
        </div>
      </div>

      <div className="categories-section">
        <h3>Categories</h3>
        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
