import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductsByCategory } from '../services/api.js';
import Product from '../components/Product.jsx';

const Category = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProductsByCategory(category);
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    getProducts();
  }, [category]);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{category.charAt(0).toUpperCase() + category.slice(1)}</h1>
      <input
        type="text"
        placeholder="Search by title or brand..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '0.5rem', marginBottom: '1rem', width: '100%' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => <Product key={product.id} product={product} />)
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
};

export default Category;