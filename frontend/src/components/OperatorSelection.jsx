import { Link } from 'react-router-dom';
import Header from './Header';

function OperatorSelection() {
  const operators = [
    { 
      id: 'airtel', 
      name: 'Airtel', 
      icon: 'bi-reception-4',
      description: 'India\'s fastest network'
    },
    { 
      id: 'jio', 
      name: 'Jio', 
      icon: 'bi-globe',
      description: 'Digital life for everyone'
    },
    { 
      id: 'vi', 
      name: 'VI (Vodafone Idea)', 
      icon: 'bi-broadcast',
      description: 'Be unlimited'
    },
    { 
      id: 'bsnl', 
      name: 'BSNL', 
      icon: 'bi-building',
      description: 'Connecting India'
    },
    { 
      id: 'mtnl', 
      name: 'MTNL', 
      icon: 'bi-telephone',
      description: 'Mumbai & Delhi'
    },
    { 
      id: 'aircel', 
      name: 'Aircel', 
      icon: 'bi-phone',
      description: 'Smart choice'
    }
  ];

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ marginBottom: '16px' }}>Choose Your Operator</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>
            Select your mobile operator to view available recharge plans
          </p>
        </div>

        <div className="grid grid-3">
          {operators.map((operator) => (
            <Link
              key={operator.id}
              to={`/plans/${operator.id}`}
              className="card"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                textAlign: 'center',
                padding: '32px 24px',
                transition: 'all 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ 
                width: '80px',
                height: '80px',
                background: '#333',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '2rem',
                color: '#fff'
              }}>
                <i className={operator.icon}></i>
              </div>
              
              <h3 style={{ 
                marginBottom: '8px',
                fontSize: '1.3rem'
              }}>
                {operator.name}
              </h3>
              
              <p style={{ 
                color: '#ccc',
                fontSize: '14px',
                marginBottom: '16px'
              }}>
                {operator.description}
              </p>
              
              <div className="btn btn-outline" style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600',
                display: 'inline-block'
              }}>
                View Plans →
              </div>
            </Link>
          ))}
        </div>

        {/* Popular Operators Section */}
        <div style={{ marginTop: '60px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '32px' }}>Most Popular</h2>
          <div className="grid grid-4">
            {operators.slice(0, 4).map((operator) => (
              <Link
                key={`popular-${operator.id}`}
                to={`/plans/${operator.id}`}
                className="card"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  textAlign: 'center',
                  padding: '24px 16px',
                  background: 'transparent'
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
                  <i className={operator.icon}></i>
                </div>
                <div style={{ 
                  fontWeight: '600',
                  fontSize: '14px'
                }}>
                  {operator.name}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div style={{ 
          marginTop: '60px',
          textAlign: 'center',
          padding: '40px',
          background: '#1a1a1a',
          borderRadius: '12px',
          border: '1px solid #333'
        }}>
          <h3 style={{ marginBottom: '16px' }}>Need Help?</h3>
          <p style={{ color: '#ccc', marginBottom: '24px' }}>
            Can't find your operator or having trouble? We're here to help!
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-outline">
              <i className="bi bi-telephone"></i> Contact Support
            </button>
            <button className="btn btn-outline">
              <i className="bi bi-chat-dots"></i> Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OperatorSelection;