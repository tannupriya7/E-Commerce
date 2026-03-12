import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogIn, UserPlus, LogOut, Package } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navStyle = {
    background: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-sm)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  };

  const navContainer = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 0'
  };

  const linkContainer = {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  };

  const navLink = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
    color: 'var(--text-secondary)'
  };
  
  const iconStyle = { width: '20px', height: '20px' };
  
  const cartBadgeStyle = {
    background: 'var(--primary)',
    color: 'white',
    borderRadius: '50%',
    padding: '0.2rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    marginLeft: '0.2rem'
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={navContainer}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
          <Package size={28} />
          <span>ModernShop</span>
        </Link>
        <div style={linkContainer}>
          <Link to="/cart" style={navLink}>
            <ShoppingCart style={iconStyle} />
            <span>Cart</span>
            {cart?.length > 0 && <span style={cartBadgeStyle}>{cart.length}</span>}
          </Link>
          {user ? (
            <>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Hi, {user.name}</span>
              <button onClick={handleLogout} style={{ ...navLink, background: 'none', cursor: 'pointer' }}>
                <LogOut style={iconStyle} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={navLink}>
                 <LogIn style={iconStyle} />
                 <span>Login</span>
              </Link>
              <Link to="/signup" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
                 <UserPlus style={iconStyle} />
                 <span>Sign Up</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
