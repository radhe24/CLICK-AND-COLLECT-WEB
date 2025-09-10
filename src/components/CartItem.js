import React from 'react';
import { useCart } from '../contexts/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  console.log('CartItem received item:', item);

  const handleIncrease = () => {
    console.log('Increasing quantity for item:', item.id, 'from', item.quantity, 'to', item.quantity + 1);
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      console.log('Decreasing quantity for item:', item.id, 'from', item.quantity, 'to', item.quantity - 1);
      updateQuantity(item.id, item.quantity - 1);
    } else {
      console.log('Removing item:', item.id);
      removeFromCart(item.id);
    }
  };

  const handleRemove = () => {
    console.log('Removing item:', item.id);
    removeFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>
        <div className="quantity-controls">
          <button onClick={handleDecrease} className="quantity-btn">-</button>
          <span className="quantity">{item.quantity}</span>
          <button onClick={handleIncrease} className="quantity-btn">+</button>
        </div>
      </div>
      <button onClick={handleRemove} className="remove-btn">
        <span className="material-icons">delete</span>
      </button>
    </div>
  );
};

export default CartItem;
