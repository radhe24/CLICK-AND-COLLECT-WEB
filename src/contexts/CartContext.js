import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase/config';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, where } from 'firebase/firestore';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setCartItems([]);
      setLoading(false);
      return;
    }

    const cartQuery = query(
      collection(db, 'Users', currentUser.uid, 'cart')
    );

    console.log('Setting up Firestore onSnapshot listener for cart');

    const unsubscribe = onSnapshot(cartQuery, (snapshot) => {
      console.log('Firestore cart snapshot received:', snapshot.docs.length, 'items');
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCartItems(items);
      setLoading(false);
    }, (error) => {
      console.error('Error in Firestore onSnapshot for cart:', error);
      setLoading(false);
    });

    return () => {
      console.log('Unsubscribing Firestore onSnapshot listener for cart');
      unsubscribe();
    };
  }, [currentUser]);

  const addToCart = async (item, quantity = 1) => {
    if (!currentUser) return;

    try {
      // Use item name as unique identifier since menu items don't have productId
      const existingItem = cartItems.find(cartItem => cartItem.name === item.name);

      if (existingItem) {
        if (quantity <= 0) {
          // Remove item if quantity is zero or less
          await deleteDoc(doc(db, 'Users', currentUser.uid, 'cart', existingItem.id));
        } else {
          await updateDoc(doc(db, 'Users', currentUser.uid, 'cart', existingItem.id), {
            quantity: quantity
          });
        }
      } else {
        if (quantity > 0) {
          await addDoc(collection(db, 'Users', currentUser.uid, 'cart'), {
            ...item,
            quantity: quantity
          });
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    console.log('updateQuantity called with:', itemId, newQuantity);
    console.log('currentUser:', currentUser);

    if (!currentUser || newQuantity <= 0) {
      console.log('Returning early - no user or invalid quantity');
      return;
    }

    try {
      console.log('Updating document:', `Users/${currentUser.uid}/cart/${itemId}`);
      await updateDoc(doc(db, 'Users', currentUser.uid, 'cart', itemId), {
        quantity: newQuantity
      });
      console.log('Quantity updated successfully');
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeFromCart = async (itemId) => {
    console.log('removeFromCart called with:', itemId);
    console.log('currentUser:', currentUser);

    if (!currentUser) {
      console.log('Returning early - no user');
      return;
    }

    try {
      console.log('Deleting document:', `Users/${currentUser.uid}/cart/${itemId}`);
      await deleteDoc(doc(db, 'Users', currentUser.uid, 'cart', itemId));
      console.log('Item removed successfully');
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    if (!currentUser) return;

    // This logic deletes all items from the user's cart in Firestore.
    try {
      // A batched write would be even more efficient for very large carts,
      // but this is perfectly fine for this application.
      for (const item of cartItems) {
        await deleteDoc(doc(db, 'Users', currentUser.uid, 'cart', item.id));
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.price) * item.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalPrice,
    getTotalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
