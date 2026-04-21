import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <h1>Dashboard</h1>
        </div>
        <div className="glass-container">
          <h2>Welcome Admin!</h2>
          <br />
          <div className="card-grid">
            <div className="glass-container stat-card">
              <h3>Total Users</h3>
              <p>1,254</p>
            </div>
            <div className="glass-container stat-card">
              <h3>Total Products</h3>
              <p>342</p>
            </div>
            <div className="glass-container stat-card">
              <h3>Total Orders</h3>
              <p>89</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
