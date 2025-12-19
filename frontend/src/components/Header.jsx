import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { useTheme } from '../context/ThemeContext';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/dashboard" className="logo" style={{ textDecoration: 'none' }}>
            <i className="bi bi-lightning-fill"></i> RechargeNow
          </Link>
          
          <nav className="nav-links">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/operators" className="nav-link">Recharge</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="nav-link">Admin</Link>
            )}
          </nav>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              onClick={toggleTheme}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '14px' }}
            >
              <i className={`bi ${isDark ? 'bi-sun' : 'bi-moon'}`}></i>
            </button>
            
            <div style={{ 
              background: isDark ? '#111111' : '#f5f5f5', 
              padding: '8px 16px', 
              borderRadius: '8px',
              border: `1px solid ${isDark ? '#333' : '#ddd'}`
            }}>
              <span style={{ color: isDark ? '#ccc' : '#666', fontSize: '14px' }}>Wallet: </span>
              <span style={{ color: isDark ? '#ffffff' : '#000000', fontWeight: '600' }}>₹{user?.wallet || 0}</span>
            </div>
            
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <button 
                style={{ 
                  color: '#ccc', 
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDark ? '#111111' : '#f5f5f5',
                  border: `1px solid ${isDark ? '#333' : '#ddd'}`
                }}
                onClick={handleLogout}
                title="Logout"
              >
                <i className="bi bi-person"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;