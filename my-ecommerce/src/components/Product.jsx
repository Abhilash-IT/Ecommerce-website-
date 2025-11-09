import React from 'react';
import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', margin: '1rem', width: '200px', textAlign: 'center' }}>
      <img src={product.thumbnail} alt={product.title} style={{ width: '100px', height: '100px' }} />
      <h3 style={{ fontSize: '1rem', height: '3rem', overflow: 'hidden' }}>{product.title}</h3>
      <p>Brand: {product.brand}</p>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`} style={{ color: '#007bff' }}>View Details</Link>
    </div>
  );
};

export default Product;