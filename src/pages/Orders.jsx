import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';

const Orders = () => {
  const orders = [
    { id: '#ORD-001', customer: 'John Doe', total: '$149.99', status: 'Delivered' },
    { id: '#ORD-002', customer: 'Alice Brown', total: '$99.99', status: 'Processing' },
    { id: '#ORD-003', customer: 'Bob Wilson', total: '$299.99', status: 'Shipped' },
  ];

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <BackButton />
          <h1>Orders</h1>
        </div>
        <div className="glass-container">
          <h2>Recent Orders</h2>
          <div className="list-container">
            {orders.map(order => (
              <div key={order.id} className="list-item">
                <div>
                  <strong>{order.id}</strong>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>{order.customer} - {order.total}</p>
                </div>
                <span style={{ 
                  padding: '5px 10px', 
                  background: order.status === 'Delivered' ? 'rgba(46, 204, 113, 0.2)' : 
                             order.status === 'Processing' ? 'rgba(241, 196, 15, 0.2)' : 
                             'rgba(52, 152, 219, 0.2)',
                  color: order.status === 'Delivered' ? '#27ae60' : 
                         order.status === 'Processing' ? '#f39c12' : 
                         '#2980b9',
                  borderRadius: '15px' 
                }}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
