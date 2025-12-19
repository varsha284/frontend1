import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';
import Header from './Header';

function Dashboard() {
  const { user } = useContext(AuthContext);

  const recentTransactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    .filter(t => t.userId === user.id)
    .slice(0, 5);

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ marginBottom: '8px' }}>Welcome back, {user.name}!</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>
            Ready to recharge your mobile? Choose your operator to get started.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-3" style={{ marginBottom: '40px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}><i className="bi bi-wallet2"></i></div>
            <h3 style={{ color: '#667eea', fontSize: '1.5rem' }}>₹{user.wallet || 0}</h3>
            <p style={{ color: '#ccc' }}>Wallet Balance</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}><i className="bi bi-phone"></i></div>
            <h3 style={{ color: '#667eea', fontSize: '1.5rem' }}>{recentTransactions.length}</h3>
            <p style={{ color: '#ccc' }}>Total Recharges</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}><i className="bi bi-gift"></i></div>
            <h3 style={{ color: '#667eea', fontSize: '1.5rem' }}>₹{recentTransactions.reduce((sum, t) => sum + (t.cashback || 0), 0)}</h3>
            <p style={{ color: '#ccc' }}>Total Cashback</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ marginBottom: '24px' }}>Quick Actions</h2>
          <div className="grid grid-2">
            <Link to="/operators" className="card" style={{ 
              textDecoration: 'none', 
              color: 'inherit',
              textAlign: 'center',
              padding: '40px 24px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}><i className="bi bi-phone"></i></div>
              <h3 style={{ marginBottom: '8px' }}>Mobile Recharge</h3>
              <p style={{ color: '#ccc' }}>Recharge your mobile instantly</p>
            </Link>
            
            <div className="card" style={{ 
              textAlign: 'center',
              padding: '40px 24px',
              opacity: '0.6'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}><i className="bi bi-wallet2"></i></div>
              <h3 style={{ marginBottom: '8px' }}>Add Money</h3>
              <p style={{ color: '#ccc' }}>Add money to your wallet</p>
              <small style={{ color: '#667eea' }}>Coming Soon</small>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>Recent Transactions</h2>
            {recentTransactions.length > 0 && (
              <Link to="/transactions" style={{ color: '#667eea', textDecoration: 'none' }}>
                View All
              </Link>
            )}
          </div>
          
          {recentTransactions.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '60px 24px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: '0.5' }}><i className="bi bi-phone"></i></div>
              <h3 style={{ marginBottom: '8px', opacity: '0.7' }}>No transactions yet</h3>
              <p style={{ color: '#ccc', marginBottom: '24px' }}>Start your first recharge to see transactions here</p>
              <Link to="/operators" className="btn btn-primary">
                Start Recharging
              </Link>
            </div>
          ) : (
            <div className="card">
              {recentTransactions.map((transaction, index) => (
                <div key={transaction.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: index < recentTransactions.length - 1 ? '1px solid #333' : 'none'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '1.2rem' }}><i className="bi bi-phone"></i></span>
                      <span style={{ fontWeight: '600' }}>{transaction.operator}</span>
                      <span style={{ 
                        background: transaction.status === 'success' ? '#22c55e' : '#ef4444',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}>
                        {transaction.status}
                      </span>
                    </div>
                    <div style={{ color: '#ccc', fontSize: '14px' }}>
                      {transaction.phone} • {new Date(transaction.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>₹{transaction.amount}</div>
                    {transaction.cashback && (
                      <div style={{ color: '#22c55e', fontSize: '12px' }}>+₹{transaction.cashback} cashback</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;