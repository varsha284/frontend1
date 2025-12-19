import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from './Header';

function PlansPage() {
  const { operator } = useParams();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const operatorInfo = {
    airtel: { name: 'Airtel', color: '#E40A0A', icon: 'signal' },
    jio: { name: 'Jio', color: '#00B0A6', icon: 'globe' },
    vi: { name: 'VI', color: '#6D04B5', icon: 'tower' },
    bsnl: { name: 'BSNL', color: '#FF671F', icon: 'building' },
    mtnl: { name: 'MTNL', color: '#1E88E5', icon: 'phone' },
    aircel: { name: 'Aircel', color: '#FF5722', icon: 'mobile' }
  };

  const plans = [
    { id: 1, amount: 99, validity: '28 days', data: '1GB/day', calls: 'Unlimited', sms: '100/day', type: 'popular' },
    { id: 2, amount: 149, validity: '28 days', data: '1.5GB/day', calls: 'Unlimited', sms: '100/day', type: 'value' },
    { id: 3, amount: 199, validity: '28 days', data: '2GB/day', calls: 'Unlimited', sms: '100/day', type: 'bestseller' },
    { id: 4, amount: 249, validity: '28 days', data: '2.5GB/day', calls: 'Unlimited', sms: '100/day', type: 'premium' },
    { id: 5, amount: 299, validity: '28 days', data: '3GB/day', calls: 'Unlimited', sms: '100/day', type: 'premium' },
    { id: 6, amount: 399, validity: '56 days', data: '2GB/day', calls: 'Unlimited', sms: '100/day', type: 'value' },
    { id: 7, amount: 499, validity: '56 days', data: '2.5GB/day', calls: 'Unlimited', sms: '100/day', type: 'bestseller' },
    { id: 8, amount: 599, validity: '84 days', data: '2GB/day', calls: 'Unlimited', sms: '100/day', type: 'premium' },
    { id: 9, amount: 699, validity: '84 days', data: '3GB/day', calls: 'Unlimited', sms: '100/day', type: 'premium' },
    { id: 10, amount: 999, validity: '365 days', data: '2GB/day', calls: 'Unlimited', sms: '100/day', type: 'annual' }
  ];

  const currentOperator = operatorInfo[operator] || { name: 'Unknown', color: '#667eea', icon: '📱' };

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Operator Header */}
        <div style={{ 
          background: `linear-gradient(135deg, ${currentOperator.color}20, ${currentOperator.color}10)`,
          padding: '32px',
          borderRadius: '16px',
          marginBottom: '40px',
          textAlign: 'center',
          border: `1px solid ${currentOperator.color}30`
        }}>
          <div style={{ 
            fontSize: '3rem', 
            marginBottom: '16px'
          }}>
            <i className={`icon-${currentOperator.icon}`}></i>
          </div>
          <h1 style={{ 
            color: currentOperator.color,
            marginBottom: '8px'
          }}>
            {currentOperator.name} Recharge Plans
          </h1>
          <p style={{ color: '#ccc' }}>
            Choose from our best recharge plans with instant activation
          </p>
        </div>

        {/* Plan Categories */}
        <div style={{ marginBottom: '32px' }}>
          <div className="grid grid-4">
            <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}><i className="icon-fire"></i></div>
              <div style={{ fontWeight: '600', color: '#ff6b35' }}>Popular</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}><i className="icon-diamond"></i></div>
              <div style={{ fontWeight: '600', color: '#667eea' }}>Premium</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}><i className="icon-wallet"></i></div>
              <div style={{ fontWeight: '600', color: '#22c55e' }}>Value</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}><i className="icon-star"></i></div>
              <div style={{ fontWeight: '600', color: '#f59e0b' }}>Bestseller</div>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-3">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className="card" 
              style={{ 
                position: 'relative',
                border: selectedPlan?.id === plan.id ? `2px solid ${currentOperator.color}` : '1px solid #333'
              }}
            >
              {/* Plan Badge */}
              {plan.type === 'bestseller' && (
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: '#f59e0b',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  BESTSELLER
                </div>
              )}
              
              {plan.type === 'popular' && (
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: '#ff6b35',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  POPULAR
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ 
                  fontSize: '2rem', 
                  color: currentOperator.color,
                  marginBottom: '8px'
                }}>
                  ₹{plan.amount}
                </h3>
                <p style={{ color: '#ccc', fontSize: '14px' }}>
                  Valid for {plan.validity}
                </p>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  paddingBottom: '8px',
                  borderBottom: '1px solid #333'
                }}>
                  <span style={{ color: '#ccc' }}>Data</span>
                  <span style={{ fontWeight: '600' }}>{plan.data}</span>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  paddingBottom: '8px',
                  borderBottom: '1px solid #333'
                }}>
                  <span style={{ color: '#ccc' }}>Voice</span>
                  <span style={{ fontWeight: '600' }}>{plan.calls}</span>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between'
                }}>
                  <span style={{ color: '#ccc' }}>SMS</span>
                  <span style={{ fontWeight: '600' }}>{plan.sms}</span>
                </div>
              </div>

              <Link
                to="/recharge"
                state={{ plan, operator: currentOperator }}
                className="btn btn-primary"
                style={{ 
                  width: '100%',
                  background: selectedPlan?.id === plan.id ? currentOperator.color : undefined
                }}
                onClick={() => setSelectedPlan(plan)}
              >
                Recharge Now
              </Link>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/operators" className="btn btn-outline">
            ← Choose Different Operator
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PlansPage;