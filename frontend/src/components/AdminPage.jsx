import { useState, useEffect } from 'react';
import Header from './Header';

function AdminPage() {
  const [activeTab, setActiveTab] = useState('transactions');
  const [transactions, setTransactions] = useState([]);
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    // Load data from localStorage
    setTransactions(JSON.parse(localStorage.getItem('transactions') || '[]'));
    setUsers(JSON.parse(localStorage.getItem('users') || '[]'));
    
    // Initialize default plans if not exists
    const defaultPlans = [
      { id: 1, operator: 'airtel', amount: 99, validity: '28 days', data: '1GB/day', calls: 'Unlimited', sms: '100/day', active: true },
      { id: 2, operator: 'jio', amount: 149, validity: '28 days', data: '1.5GB/day', calls: 'Unlimited', sms: '100/day', active: true },
      { id: 3, operator: 'vi', amount: 199, validity: '28 days', data: '2GB/day', calls: 'Unlimited', sms: '100/day', active: true }
    ];
    
    const savedPlans = JSON.parse(localStorage.getItem('plans') || JSON.stringify(defaultPlans));
    setPlans(savedPlans);
    localStorage.setItem('plans', JSON.stringify(savedPlans));
  }, []);

  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCashback = transactions.reduce((sum, t) => sum + (t.cashback || 0), 0);

  const handleDeleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    setTransactions(updatedTransactions);
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
  };

  const handleTogglePlan = (id) => {
    const updatedPlans = plans.map(p => 
      p.id === id ? { ...p, active: !p.active } : p
    );
    setPlans(updatedPlans);
    localStorage.setItem('plans', JSON.stringify(updatedPlans));
  };

  const handleAddPlan = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newPlan = {
      id: Date.now(),
      operator: formData.get('operator'),
      amount: parseInt(formData.get('amount')),
      validity: formData.get('validity'),
      data: formData.get('data'),
      calls: formData.get('calls'),
      sms: formData.get('sms'),
      active: true
    };
    
    const updatedPlans = [...plans, newPlan];
    setPlans(updatedPlans);
    localStorage.setItem('plans', JSON.stringify(updatedPlans));
    e.target.reset();
  };

  const handleDeletePlan = (id) => {
    const updatedPlans = plans.filter(p => p.id !== id);
    setPlans(updatedPlans);
    localStorage.setItem('plans', JSON.stringify(updatedPlans));
  };

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ marginBottom: '8px' }}>Admin Dashboard</h1>
          <p style={{ color: '#ccc' }}>Manage transactions, users, and recharge plans</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-4" style={{ marginBottom: '40px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}><i className="bi bi-wallet2"></i></div>
            <h3>₹{totalRevenue}</h3>
            <p style={{ color: '#ccc' }}>Total Revenue</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}><i className="bi bi-phone"></i></div>
            <h3>{transactions.length}</h3>
            <p style={{ color: '#ccc' }}>Total Recharges</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}><i className="bi bi-person"></i></div>
            <h3>{users.length}</h3>
            <p style={{ color: '#ccc' }}>Total Users</p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}><i className="bi bi-gift"></i></div>
            <h3>₹{totalCashback}</h3>
            <p style={{ color: '#ccc' }}>Total Cashback</p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          marginBottom: '32px',
          borderBottom: '1px solid #222'
        }}>
          <button
            onClick={() => setActiveTab('transactions')}
            style={{
              background: 'none',
              border: 'none',
              color: activeTab === 'transactions' ? '#000000' : '#666',
              padding: '12px 16px',
              cursor: 'pointer',
              borderBottom: activeTab === 'transactions' ? '2px solid #000000' : 'none'
            }}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('users')}
            style={{
              background: 'none',
              border: 'none',
              color: activeTab === 'users' ? '#000000' : '#666',
              padding: '12px 16px',
              cursor: 'pointer',
              borderBottom: activeTab === 'users' ? '2px solid #000000' : 'none'
            }}
          >
            Users
          </button>
          <button
            onClick={() => setActiveTab('plans')}
            style={{
              background: 'none',
              border: 'none',
              color: activeTab === 'plans' ? '#000000' : '#666',
              padding: '12px 16px',
              cursor: 'pointer',
              borderBottom: activeTab === 'plans' ? '2px solid #000000' : 'none'
            }}
          >
            Plans
          </button>
        </div>

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div className="card">
            <h3 style={{ marginBottom: '24px' }}>All Transactions</h3>
            {transactions.length === 0 ? (
              <p style={{ color: '#ccc', textAlign: 'center', padding: '40px' }}>
                No transactions found
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #333' }}>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>ID</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Phone</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Operator</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Amount</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Status</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Date</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '12px', fontFamily: 'monospace' }}>
                          TXN{transaction.id}
                        </td>
                        <td style={{ padding: '12px' }}>{transaction.phone}</td>
                        <td style={{ padding: '12px' }}>{transaction.operator}</td>
                        <td style={{ padding: '12px', fontWeight: '600' }}>₹{transaction.amount}</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{
                            background: transaction.status === 'success' ? '#22c55e' : '#ef4444',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px'
                          }}>
                            {transaction.status}
                          </span>
                        </td>
                        <td style={{ padding: '12px' }}>
                          {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td style={{ padding: '12px' }}>
                          <button
                            onClick={() => handleDeleteTransaction(transaction.id)}
                            style={{
                              background: '#ef4444',
                              color: 'white',
                              border: 'none',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="card">
            <h3 style={{ marginBottom: '24px' }}>All Users</h3>
            {users.length === 0 ? (
              <p style={{ color: '#ccc', textAlign: 'center', padding: '40px' }}>
                No users found
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #333' }}>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Name</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Email</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Phone</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Wallet</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#ccc' }}>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.email} style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '12px' }}>{user.name}</td>
                        <td style={{ padding: '12px' }}>{user.email}</td>
                        <td style={{ padding: '12px' }}>{user.phone}</td>
                        <td style={{ padding: '12px', fontWeight: '600' }}>₹{user.wallet || 0}</td>
                        <td style={{ padding: '12px' }}>
                          {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Plans Tab */}
        {activeTab === 'plans' && (
          <div>
            {/* Add Plan Form */}
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '24px' }}>Add New Plan</h3>
              <form onSubmit={handleAddPlan} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <select name="operator" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }}>
                  <option value="">Select Operator</option>
                  <option value="airtel">Airtel</option>
                  <option value="jio">Jio</option>
                  <option value="vi">Vi</option>
                  <option value="bsnl">BSNL</option>
                </select>
                <input name="amount" type="number" placeholder="Amount" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }} />
                <input name="validity" placeholder="Validity" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }} />
                <input name="data" placeholder="Data" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }} />
                <input name="calls" placeholder="Calls" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }} />
                <input name="sms" placeholder="SMS" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: 'white' }} />
                <button type="submit" className="btn btn-primary">Add Plan</button>
              </form>
            </div>

            {/* Plans List */}
            <div className="card">
              <h3 style={{ marginBottom: '24px' }}>Manage Plans</h3>
              {plans.length === 0 ? (
                <p style={{ color: '#ccc', textAlign: 'center', padding: '40px' }}>
                  No plans found
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '16px' }}>
                  {plans.map((plan) => (
                    <div key={plan.id} style={{
                      border: '1px solid #333',
                      borderRadius: '8px',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      opacity: plan.active ? 1 : 0.5
                    }}>
                      <div>
                        <h4 style={{ marginBottom: '8px', textTransform: 'capitalize' }}>
                          {plan.operator} - ₹{plan.amount}
                        </h4>
                        <p style={{ color: '#ccc', margin: 0 }}>
                          {plan.validity} | {plan.data} | {plan.calls} | {plan.sms}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleTogglePlan(plan.id)}
                          style={{
                            background: plan.active ? '#ef4444' : '#22c55e',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          {plan.active ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          onClick={() => handleDeletePlan(plan.id)}
                          style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
