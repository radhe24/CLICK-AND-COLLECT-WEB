import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useCart } from '../contexts/CartContext';
import MenuItem from '../components/MenuItem';
import './MenuPage.css';

const MenuPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);

  useEffect(() => {
    console.log('MenuPage useEffect, category:', category);
    // For debugging, try hardcoding category to test data fetch
    const testCategory = category || 'Lunch'; // fallback to 'Lunch' or any known category
    console.log('Using testCategory:', testCategory);

    const menuQuery = collection(db, 'FOOD', testCategory, 'Menu');

    const unsubscribe = onSnapshot(menuQuery, (snapshot) => {
      console.log('Filtered menu items fetched:', snapshot.docs.length);
      snapshot.docs.forEach(doc => {
        console.log('Menu item category:', doc.data().category, 'name:', doc.data().name);
      });
      const filteredItems = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMenuItems(filteredItems);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error('Error fetching menu items:', err);
      setError('Failed to load menu items');
      setLoading(false);
    });

    return unsubscribe;
  }, [category]);

  const filteredItems = menuItems.filter(item => {
    if (vegOnly && !item.isVeg) return false;
    if (nonVegOnly && item.isVeg) return false;
    return true;
  });



  return (
    <div className="menu-page">
      <header className="menu-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <span className="material-icons">arrow_back</span>
        </button>
        <h1>{category} Menu</h1>
        <button className="cart-btn" onClick={() => navigate('/cart')}>
          <span className="material-icons">shopping_cart</span>
        </button>
      </header>

      <div className="filters">
        <label>
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
          />
          Veg Only
        </label>
        <label>
          <input
            type="checkbox"
            checked={nonVegOnly}
            onChange={(e) => setNonVegOnly(e.target.checked)}
          />
          Non-Veg Only
        </label>
      </div>

      <div className="menu-grid">
        {loading ? (
          <p>Loading menu...</p>
        ) : (
          filteredItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))
        )}
      </div>
    </div>
  );
};

export default MenuPage;
