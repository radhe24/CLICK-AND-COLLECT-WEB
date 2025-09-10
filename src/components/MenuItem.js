import React from 'react';
import { useCart } from '../contexts/CartContext';
import './MenuItem.css';

const MenuItem = ({ item }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      name: item.name,
      price: item.price,
      image: item.image
    });
  };

  return (
    <div className="menu-item">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button className="add-to-cart-btn" onClick={handleAddToCart}>
        <span className="material-icons">add</span>
        Add to Cart
      </button>
    </div>
  );
};

export default MenuItem;
