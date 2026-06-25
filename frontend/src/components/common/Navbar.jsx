import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🐛</span>
          <div>
            <div className="logo-main">A1 Pest Control</div>
            <div className="logo-sub">Professional Pest Management</div>
          </div>
        </Link>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/services" onClick={() => setOpen(false)}>Services</Link></li>
          <li><Link to="/booking" onClick={() => setOpen(false)}>Book Now</Link></li>
          <li><Link to="/reviews" onClick={() => setOpen(false)}>Reviews</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
          {user ? (
            <>
              <li><Link to="/admin" onClick={() => setOpen(false)}>Dashboard</Link></li>
              <li><button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button></li>
            </>
          ) : (
            <li><Link to="/admin/login" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Admin Login</Link></li>
          )}
        </ul>

        <button className="hamburger" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
