import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <i className="bi bi-lightning-fill"></i> RechargeNow
            </div>
            <nav className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="#about" className="nav-link">About</Link>
              <Link to="#features" className="nav-link">Features</Link>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" style={{ 
        background: 'linear-gradient(135deg, #FFAB91 0%, #FF8A65 100%)',
        padding: '100px 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', fontWeight: '800' }}>
            Ultimate Mobile Recharge Experience
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: '0.9' }}>
            Fast, secure, and reliable mobile recharge with exclusive offers and instant activation
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn btn-primary btn-lg">
              Get Started Now
            </Link>
            <Link to="#features" className="btn btn-outline btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '80px 0', background: '#000000' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Why Choose RechargeNow?</h2>
            <p style={{ fontSize: '1.1rem', color: '#ccc' }}>Experience the best mobile recharge platform</p>
          </div>
          
          <div className="grid grid-3">
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-lightning-fill"></i></div>
              <h3 style={{ marginBottom: '16px' }}>Instant Recharge</h3>
              <p style={{ color: '#ccc' }}>Get your recharge activated within seconds with our lightning-fast service</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-shield-check"></i></div>
              <h3 style={{ marginBottom: '16px' }}>100% Secure</h3>
              <p style={{ color: '#ccc' }}>Bank-level security with encrypted transactions and data protection</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-gift"></i></div>
              <h3 style={{ marginBottom: '16px' }}>Best Offers</h3>
              <p style={{ color: '#ccc' }}>Exclusive cashback and discount offers on every recharge</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-phone"></i></div>
              <h3 style={{ marginBottom: '16px' }}>All Operators</h3>
              <p style={{ color: '#ccc' }}>Support for Airtel, Jio, VI, BSNL and all major operators</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-wallet2"></i></div>
              <h3 style={{ marginBottom: '16px' }}>Wallet System</h3>
              <p style={{ color: '#ccc' }}>Store money in your wallet for faster and easier recharges</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}><i className="bi bi-bar-chart"></i></div>
              <h3 style={{ marginBottom: '16px' }}>Transaction History</h3>
              <p style={{ color: '#ccc' }}>Track all your recharges and transactions in one place</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '80px 0', background: '#111111' }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>About RechargeNow</h2>
              <p style={{ fontSize: '1.1rem', color: '#ccc', marginBottom: '24px' }}>
                We are India's leading mobile recharge platform, trusted by millions of users for fast, 
                secure, and reliable recharge services. Our mission is to make mobile recharges simple, 
                quick, and rewarding.
              </p>
              <div style={{ display: 'flex', gap: '40px', marginBottom: '32px' }}>
                <div>
                  <h3 style={{ color: '#FFAB91', fontSize: '2rem' }}>1M+</h3>
                  <p style={{ color: '#ccc' }}>Happy Users</p>
                </div>
                <div>
                  <h3 style={{ color: '#FFAB91', fontSize: '2rem' }}>₹100Cr+</h3>
                  <p style={{ color: '#ccc' }}>Recharged</p>
                </div>
                <div>
                  <h3 style={{ color: '#FFAB91', fontSize: '2rem' }}>24/7</h3>
                  <p style={{ color: '#ccc' }}>Support</p>
                </div>
              </div>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Join Us Today
              </Link>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=300&h=400&fit=crop" 
                alt="Digital Mobile Services" 
                style={{
                  width: '300px',
                  height: '400px',
                  borderRadius: '20px',
                  objectFit: 'cover',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #FFAB91 0%, #FF8A65 100%)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Ready to Get Started?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: '0.9' }}>
            Join millions of users and experience the fastest mobile recharge service
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn btn-outline btn-lg" style={{ background: 'white', color: '#FFAB91', border: 'none' }}>
              Create Account
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Login Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#000000', padding: '40px 0', textAlign: 'center', borderTop: '1px solid #222' }}>
        <div className="container">
          <div className="logo" style={{ justifyContent: 'center', marginBottom: '20px' }}>
            <i className="bi bi-lightning-fill"></i> RechargeNow
          </div>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Fast, secure, and reliable mobile recharge platform
          </p>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#" style={{ color: '#666', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#666', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: '#666', textDecoration: 'none' }}>Contact Us</a>
            <a href="#" style={{ color: '#666', textDecoration: 'none' }}>Support</a>
          </div>
          <p style={{ color: '#666', marginTop: '20px' }}>
            © 2024 RechargeNow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;