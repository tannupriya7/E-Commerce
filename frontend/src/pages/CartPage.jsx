import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Trash2, ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '5rem' }}>
        <h2>Please <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link> to view your cart</h2>
      </div>
    );
  }

  const handleCheckout = async () => {
    setCheckoutLoading(true);
    try {
      const orderItems = cart.map(item => ({
        name: item.product.name,
        qty: item.quantity,
        image: item.product.image,
        price: item.product.price,
        product: item.product._id
      }));

      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5005/api/orders', {
        orderItems,
        shippingAddress: { address: '123 Test St', city: 'Testville', postalCode: '12345', country: 'Testland' },
        paymentMethod: 'PayPal',
        totalPrice: cart.reduce((acc, item) => acc + item.quantity * item.product.price, 0).toFixed(2)
      }, config);

      await clearCart();
      setCheckoutLoading(false);
      alert('Order placed successfully!');
      navigate('/');
    } catch (error) {
      console.error(error);
      setCheckoutLoading(false);
      alert('Checkout failed');
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ShoppingBag size={64} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
        <Link to="/" className="btn-primary">Go Shopping</Link>
      </div>
    );
  }

  const totalPrice = cart.reduce((acc, item) => acc + item.quantity * item.product.price, 0).toFixed(2);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '2rem' }}>
      <div>
        <h1 className="title" style={{ marginBottom: '1.5rem' }}>Shopping Cart</h1>
        <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {cart.map(item => (
            <div key={item.product._id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
              <img src={item.product.image} alt={item.product.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '0.5rem' }} />
              <div style={{ flex: 1 }}>
                <Link to={`/product/${item.product._id}`} style={{ fontWeight: 600, fontSize: '1.125rem' }}>{item.product.name}</Link>
                <div style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>${item.product.price.toFixed(2)}</div>
              </div>
              <div style={{ fontWeight: 600 }}>Qty: {item.quantity}</div>
              <button onClick={() => removeFromCart(item.product._id)} style={{ background: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}>
                <Trash2 />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <div className="glass-card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Order Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
            <span>${totalPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: 800, fontSize: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
            <span>Total</span>
            <span>${totalPrice}</span>
          </div>
          <button 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.125rem' }}
            onClick={handleCheckout}
            disabled={checkoutLoading}
          >
            {checkoutLoading ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
