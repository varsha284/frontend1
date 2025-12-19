import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get users from localStorage (simulating database)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      
      if (user) {
        login(user);
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #FFAB91 0%, #FF8A65 100%)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', margin: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="logo" style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <i className="bi bi-lightning-fill"></i> RechargeNow
          </div>
          <h2 style={{ marginBottom: '8px' }}>Welcome Back</h2>
          <p style={{ color: '#ccc' }}>Sign in to your account</p>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginBottom: '16px' }}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#ccc' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color: '#FFAB91', textDecoration: 'none' }}>
              Sign up here
            </Link>
          </p>
          <Link to="/" style={{ color: '#FFAB91', textDecoration: 'none', fontSize: '14px' }}>
            ← Back to Home
          </Link>
        </div>

        {/* Admin Access */}
        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          background: '#0f0f0f', 
          borderRadius: '8px',
          border: '1px solid #333'
        }}>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', color: '#FFAB91' }}>Admin Access:</h4>
          <p style={{ fontSize: '12px', color: '#ccc', margin: '4px 0' }}>
            <strong>Admin:</strong> admin@demo.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;