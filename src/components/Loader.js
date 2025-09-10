import React from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loader.css';

const Loader = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading time, then navigate to login
    const timer = setTimeout(() => {
      navigate('/');
    }, 2000); // 2 seconds loading

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="loader-container">
      <div className="loader-content">
        <img src="/logo192.png" alt="Logo" className="loader-logo" />
        <h1 className="loader-title">Click and Collect</h1>
        <div className="loader-spinner"></div>
      </div>
    </div>
  );
};

export default Loader;
