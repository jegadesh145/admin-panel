import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';

const Settings = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <BackButton />
          <h1>Settings</h1>
        </div>
        <div className="glass-container">
          <h2>Account Settings</h2>
          <div style={{ marginTop: '2rem' }}>
            <p style={{ marginBottom: '1rem' }}>Manage your account preferences and settings here.</p>
            <button 
              onClick={handleLogout}
              className="btn" 
              style={{ background: '#ff4757', width: 'auto', padding: '10px 20px' }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
