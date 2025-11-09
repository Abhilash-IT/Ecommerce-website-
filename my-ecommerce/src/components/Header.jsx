import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';

const Header = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <header style={{ backgroundColor: '#333', color: '#fff', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.2rem' }}>My Ecommerce</Link>
      <nav>
        <Link to="/shop" style={{ marginRight: '1rem', color: '#fff' }}>Shop</Link>
        <Link to="/category/smartphones" style={{ marginRight: '1rem', color: '#fff' }}>Mobile Phones</Link>
        <Link to="/category/laptops" style={{ marginRight: '1rem', color: '#fff' }}>Laptops</Link>

        {/* ✅ Add Earbuds Category Here */}
        <Link to="/category/earbuds" style={{ marginRight: '1rem', color: '#fff' }}>Earbuds</Link>

        <Link to="/cart" style={{ color: '#fff' }}>Cart ({totalItems})</Link>
      </nav>
    </header>
  );
};

export default Header;
