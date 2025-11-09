import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api.js';
import { CartContext } from '../context/CartContext.jsx';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    };
    getProduct();
  }, [id]);

  if (!product) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ display: 'flex', padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <img src={product.thumbnail} alt={product.title} style={{ width: '300px', marginRight: '2rem' }} />
      <div>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{product.title}</h1>
        <p>Brand: {product.brand}</p>
        <p style={{ marginBottom: '1rem' }}>{product.description}</p>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>${product.price}</h2>
        <button
          onClick={() => addToCart({ ...product, thumbnail: product.thumbnail })}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;