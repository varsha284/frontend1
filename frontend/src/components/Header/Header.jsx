import './Header.css';
import { useState } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogin = () => {
    window.location.href = '/login';
  };

  const handleSignup = () => {
    window.location.href = '/signup';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="/" className="logo-link">
              <div className="logo-icon">R</div>
              <div className="logo-text">
                <span className="logo-primary">Recharge</span>
                <span className="logo-secondary">Now</span>
              </div>
            </a>
          </div>

          {/* Mobile menu button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <span className={isMenuOpen ? 'active' : ''}></span>
            <span className={isMenuOpen ? 'active' : ''}></span>
            <span className={isMenuOpen ? 'active' : ''}></span>
          </button>

          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <a href="/" className="nav-link active">
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </a>
            <a href="/plans" className="nav-link">
              <span className="nav-icon">📋</span>
              <span className="nav-text">Plans</span>
            </a>
            <a href="/offers" className="nav-link">
              <span className="nav-icon">🎁</span>
              <span className="nav-text">Offers</span>
            </a>
            <a href="/history" className="nav-link">
              <span className="nav-icon">📊</span>
              <span className="nav-text">History</span>
            </a>
          </nav>

          <div className="header-actions">
            <div className="quick-actions">
              <button className="quick-action-btn" title="Notifications">
                <span className="action-icon">🔔</span>
                <span className="notification-badge">3</span>
              </button>
              <button className="quick-action-btn" title="Help">
                <span className="action-icon">❓</span>
              </button>
            </div>
            
            <div className="auth-buttons">
              <button className="btn btn-login" onClick={handleLogin}>
                <span className="btn-icon">👤</span>
                <span className="btn-text">Login</span>
              </button>
              <button className="btn btn-primary" onClick={handleSignup}>
                <span className="btn-icon">✨</span>
                <span className="btn-text">Sign Up Free</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;