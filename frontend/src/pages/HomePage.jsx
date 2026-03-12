import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5005/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem'
  };

  const imgStyle = {
    width: '100%',
    height: '240px',
    objectFit: 'cover',
    borderTopLeftRadius: '1rem',
    borderTopRightRadius: '1rem'
  };

  const contentStyle = {
    padding: '1.5rem'
  };

  const categoryStyle = {
    fontSize: '0.875rem',
    color: 'var(--primary)',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '0.5rem',
    display: 'block'
  };

  const titleStyle = {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '0.5rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };

  const priceStyle = {
    fontSize: '1.5rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    marginTop: '1rem'
  };

  if (loading) return <div className="loader"></div>;

  return (
    <div>
      <h1 className="title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Discover Latest Trends</h1>
      <div style={gridStyle}>
        {products.map(product => (
          <div key={product._id} className="glass-card">
            <Link to={`/product/${product._id}`}>
              <img src={product.image} alt={product.name} style={imgStyle} />
              <div style={contentStyle}>
                <span style={categoryStyle}>{product.category}</span>
                <h2 style={titleStyle}>{product.name}</h2>
                <div style={priceStyle}>${product.price.toFixed(2)}</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
