import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';

const Products = () => {
  const products = [
    { id: 1, name: 'Wireless Headphones', price: '$99.99', stock: 45 },
    { id: 2, name: 'Smart Watch', price: '$199.99', stock: 12 },
    { id: 3, name: 'Mechanical Keyboard', price: '$149.99', stock: 28 },
  ];

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <BackButton />
          <h1>Products Management</h1>
        </div>
        <div className="glass-container">
          <h2>Inventory</h2>
          <div className="list-container">
            {products.map(product => (
              <div key={product.id} className="list-item">
                <div>
                  <strong>{product.name}</strong>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Stock: {product.stock}</p>
                </div>
                <span style={{ fontWeight: 'bold' }}>{product.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
