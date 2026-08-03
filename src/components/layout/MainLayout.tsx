import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const MainLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <div className="layout-container">
      <header className="top-navbar">
        <div className="top-navbar-inner">
          <Link to="/requests" className="navbar-brand">
            <span>Customer Service Request Portal</span>
          </Link>
          
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        <div className={`navbar-actions ${isMenuOpen ? 'mobile-open' : ''}`}>
          <span className="user-label" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {user?.fullName || 'Authenticated User'}
          </span>
          <button 
            className="btn btn-outline" 
            style={{ padding: '0.5rem 1rem', width: '100%', justifyContent: 'center' }}
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </header>

      <main className="main-content">
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Outlet />
        </div>
      </main>

      <footer style={{ 
        textAlign: 'center', 
        padding: '2rem 1.5rem', 
        color: 'var(--text-secondary)', 
        fontSize: '0.875rem',
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-color)'
      }}>
        @ {new Date().getFullYear()} Customer Service Request Portal
      </footer>
    </div>
  );
};
