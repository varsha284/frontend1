import { useState, useContext } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../App';
import Header from './Header';

function RechargePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const { plan, operator } = location.state || {};
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRecharge = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber || phoneNumber.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create transaction
      const transaction = {
        id: Date.now(),
        userId: user.id,
        phone: phoneNumber,
        operator: operator.name,
        amount: plan.amount,
        plan: plan,
        status: 'success',
        date: new Date().toISOString(),
        cashback: Math.floor(plan.amount * 0.05) // 5% cashback
      };
      
      // Save transaction
      const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      transactions.push(transaction);
      localStorage.setItem('transactions', JSON.stringify(transactions));
      
      // Navigate to receipt
      navigate('/receipt', { state: { transaction } });
      
    } catch (err) {
      setError('Recharge failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!plan || !operator) {
    return (
      <div>
        <Header />
        <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
          <h2>No plan selected</h2>
          <p style={{ color: '#ccc', marginBottom: '24px' }}>
            Please select a plan first
          </p>
          <Link to="/operators" className="btn btn-primary">
            Choose Operator
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          {/* Plan Summary */}
          <div className="card" style={{ marginBottom: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ 
                fontSize: '2rem', 
                marginBottom: '8px'
              }}>
                {operator.icon}
              </div>
              <h2 style={{ color: '#FFAB91' }}>
                {operator.name} - ₹{plan.amount}
              </h2>
              <p style={{ color: '#ccc' }}>
                {plan.data} • {plan.validity} • {plan.calls}
              </p>
            </div>
            
            <div style={{ 
              background: '#000000',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #222'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Plan Amount:</span>
                <span>₹{plan.amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Cashback (5%):</span>
                <span style={{ color: '#22c55e' }}>₹{Math.floor(plan.amount * 0.05)}</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                paddingTop: '8px',
                borderTop: '1px solid #222',
                fontWeight: '600'
              }}>
                <span>Total Amount:</span>
                <span>₹{plan.amount}</span>
              </div>
            </div>
          </div>

          {/* Phone Number Form */}
          <div className="card">
            <h3 style={{ marginBottom: '24px' }}>Enter Mobile Number</h3>
            
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}
            
            <form onSubmit={handleRecharge}>
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    background: '#111111',
                    border: '1px solid #222',
                    borderRight: 'none',
                    borderRadius: '8px 0 0 8px',
                    padding: '12px 16px',
                    color: '#ccc'
                  }}>
                    +91
                  </div>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter 10-digit mobile number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    style={{ 
                      borderRadius: '0 8px 8px 0',
                      borderLeft: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg" 
                style={{ 
                  width: '100%',
                  background: '#FFAB91'
                }}
                disabled={loading || phoneNumber.length !== 10}
              >
                {loading ? (
                  <>
                    <span style={{ marginRight: '8px' }}><i className="bi bi-hourglass-split"></i></span>
                    Processing Recharge...
                  </>
                ) : (
                  <>
                    <span style={{ marginRight: '8px' }}><i className="bi bi-lightning-fill"></i></span>
                    Recharge ₹{plan.amount}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Security Info */}
          <div style={{ 
            textAlign: 'center',
            marginTop: '24px',
            padding: '16px',
            background: '#000000',
            borderRadius: '8px',
            border: '1px solid #222'
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}><i className="bi bi-lock"></i></div>
            <p style={{ color: '#ccc', fontSize: '14px' }}>
              Your transaction is secured with 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RechargePage;