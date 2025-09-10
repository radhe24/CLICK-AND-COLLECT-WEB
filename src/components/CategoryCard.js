import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/menu/${category.name}`);
  };

  return (
    <div className="category-card" onClick={handleClick}>
      <img src={category.image} alt={category.name} />
      <p>{category.name}</p>
    </div>
  );
};

export default CategoryCard;
