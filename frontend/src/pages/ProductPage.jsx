import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [addLoading, setAddLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5005/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAddLoading(true);
    await addToCart(product._id, 1);
    setAddLoading(false);
    navigate('/cart');
  };

  if (loading) return <div className="loader"></div>;
  if (!product) return <h2>Product not found</h2>;

  const wrapperStyle = {
    display: 'flex',
    flexDirection: 'row',
    gap: '4rem',
    marginTop: '2rem',
    alignItems: 'center'
  };

  const imgStyle = {
    flex: 1,
    width: '100%',
    borderRadius: '1rem',
    boxShadow: 'var(--shadow-lg)'
  };

  const detailsStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  };

  return (
    <div className="glass-card" style={{ padding: '3rem', margin: '2rem 0' }}>
      <div style={wrapperStyle}>
        <img src={product.image} alt={product.name} style={imgStyle} />
        <div style={detailsStyle}>
          <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2 }}>{product.name}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>{product.description}</p>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            ${product.price.toFixed(2)}
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
            <span style={{ fontWeight: 600, color: product.countInStock > 0 ? '#10b981' : '#ef4444' }}>
              {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <button 
            onClick={handleAddToCart}
            disabled={product.countInStock === 0 || addLoading}
            className="btn-primary"
            style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', marginTop: '1rem', opacity: product.countInStock === 0 ? 0.5 : 1 }}
          >
            <ShoppingCart />
            {addLoading ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
