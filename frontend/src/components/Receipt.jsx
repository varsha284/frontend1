import { useLocation, Link } from 'react-router-dom';
import Header from './Header';

function Receipt() {
  const location = useLocation();
  const { transaction } = location.state || {};

  if (!transaction) {
    return (
      <div>
        <Header />
        <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
          <h2>No transaction found</h2>
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Recharge Receipt',
        text: `Recharge successful! ₹${transaction.amount} recharged to ${transaction.phone}`,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      const text = `Recharge Receipt\n\nOperator: ${transaction.operator}\nPhone: ${transaction.phone}\nAmount: ₹${transaction.amount}\nStatus: ${transaction.status}\nDate: ${new Date(transaction.date).toLocaleString()}`;
      navigator.clipboard.writeText(text);
      alert('Receipt copied to clipboard!');
    }
  };

  return (
    <div>
      <Header />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          {/* Success Animation */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: '#22c55e',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              fontSize: '2rem',
              animation: 'pulse 2s infinite'
            }}>
              <i className="bi bi-check-circle-fill"></i>
            </div>
            <h1 style={{ color: '#22c55e', marginBottom: '8px' }}>
              Recharge Successful!
            </h1>
            <p style={{ color: '#ccc' }}>
              Your mobile has been recharged successfully
            </p>
          </div>

          {/* Receipt Card */}
          <div className="card" style={{ marginBottom: '32px' }}>
            <div style={{ 
              textAlign: 'center',
              paddingBottom: '20px',
              marginBottom: '20px',
              borderBottom: '1px solid #222'
            }}>
              <div className="logo" style={{ justifyContent: 'center', marginBottom: '8px' }}>
                <i className="bi bi-lightning-fill"></i> RechargeNow
              </div>
              <p style={{ color: '#ccc', fontSize: '14px' }}>
                Transaction Receipt
              </p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Transaction ID:</span>
                <span style={{ fontWeight: '600', fontFamily: 'monospace' }}>
                  TXN{transaction.id}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Mobile Number:</span>
                <span style={{ fontWeight: '600' }}>{transaction.phone}</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Operator:</span>
                <span style={{ fontWeight: '600' }}>{transaction.operator}</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Plan Details:</span>
                <span style={{ fontWeight: '600' }}>
                  {transaction.plan.data} • {transaction.plan.validity}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Amount:</span>
                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>
                  ₹{transaction.amount}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Cashback:</span>
                <span style={{ fontWeight: '600', color: '#22c55e' }}>
                  +₹{transaction.cashback}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '12px',
                paddingBottom: '8px'
              }}>
                <span style={{ color: '#ccc' }}>Status:</span>
                <span style={{ 
                  fontWeight: '600',
                  color: transaction.status === 'success' ? '#22c55e' : '#ef4444',
                  textTransform: 'uppercase'
                }}>
                  {transaction.status}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                paddingTop: '12px',
                borderTop: '1px solid #222'
              }}>
                <span style={{ color: '#ccc' }}>Date & Time:</span>
                <span style={{ fontWeight: '600' }}>
                  {new Date(transaction.date).toLocaleString()}
                </span>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              background: '#000000',
              borderRadius: '8px',
              border: '1px solid #222'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: '#333',
                margin: '0 auto 8px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                <i className="bi bi-phone"></i>
              </div>
              <p style={{ color: '#ccc', fontSize: '12px' }}>
                Scan for digital receipt
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-2" style={{ marginBottom: '24px' }}>
            <button 
              onClick={handlePrint}
              className="btn btn-outline"
            >
              <i className="bi bi-printer"></i> Print Receipt
            </button>
            <button 
              onClick={handleShare}
              className="btn btn-outline"
            >
              <i className="bi bi-share"></i> Share Receipt
            </button>
          </div>

          {/* Navigation Buttons */}
          <div className="grid grid-2">
            <Link to="/operators" className="btn btn-primary">
              Recharge Again
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Go to Dashboard
            </Link>
          </div>

          {/* Thank You Message */}
          <div style={{ 
            textAlign: 'center',
            marginTop: '32px',
            padding: '20px',
            background: '#000000',
            borderRadius: '8px',
            border: '1px solid #222'
          }}>
            <h3 style={{ marginBottom: '8px' }}>Thank You! <i className="bi bi-emoji-smile"></i></h3>
            <p style={{ color: '#ccc', fontSize: '14px' }}>
              Thank you for using RechargeNow. Your recharge will be activated within 5 minutes.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        
        @media print {
          .btn, .header { display: none !important; }
          .card { box-shadow: none !important; border: 1px solid #000 !important; }
        }
      `}</style>
    </div>
  );
}

export default Receipt;