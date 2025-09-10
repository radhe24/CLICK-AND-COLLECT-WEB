import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const menuItems = [
  // Breakfast
  { name: 'Idli', price: '30', image: '/assets/idli.png', isVeg: true },
  { name: 'Dosa', price: '40', image: '/assets/dosa.png', isVeg: true },
  { name: 'Poha', price: '25', image: '/assets/poha.png', isVeg: true },

  // Lunch
  { name: 'Biryani', price: '80', image: '/assets/biryani.png', isVeg: false },
  { name: 'Veg Thali', price: '60', image: '/assets/veg.png', isVeg: true },
  { name: 'Non-Veg Thali', price: '90', image: '/assets/non-veg.png', isVeg: false },

  // Snacks
  { name: 'Samosa', price: '15', image: '/assets/samosa.png', isVeg: true },
  { name: 'Pakora', price: '20', image: '/assets/pakora.png', isVeg: true },
  { name: 'Chicken Nuggets', price: '50', image: '/assets/chicken.png', isVeg: false },

  // Drinks
  { name: 'Tea', price: '10', image: '/assets/tea.png', isVeg: true },
  { name: 'Coffee', price: '15', image: '/assets/coffee.png', isVeg: true },
  { name: 'Juice', price: '25', image: '/assets/juice.png', isVeg: true },

  // Pastries
  { name: 'Pastry', price: '30', image: '/assets/pastry.png', isVeg: true },
  { name: 'Cake', price: '40', image: '/assets/cake.png', isVeg: true },
  { name: 'Cookies', price: '20', image: '/assets/cookies.png', isVeg: true },
];

export const populateMenu = async () => {
  const categories = ['Breakfast', 'Lunch', 'Snacks', 'Drinks', 'Pastries'];

  try {
    for (const category of categories) {
      const categoryItems = menuItems.filter(item => item.category === category).map(({ category, ...rest }) => rest);
      for (const item of categoryItems) {
        await addDoc(collection(db, 'FOOD', category, 'Menu'), item);
        console.log(`Added ${item.name} to ${category}`);
      }
    }
    console.log('Menu populated successfully');
  } catch (error) {
    console.error('Error populating menu:', error);
  }
};
