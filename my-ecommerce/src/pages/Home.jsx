import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api.js';
import Product from '../components/Product.jsx';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    getProducts();
  }, []);

  return (
    <div style={{ textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Welcome to My Ecommerce</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Featured Products</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        {products.length > 0 ? (
          products.map(product => <Product key={product.id} product={product} />)
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </div>
  );
};

export default Home;