import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';

const Users = () => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Admin' },
  ];

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <BackButton />
          <h1>Users Management</h1>
        </div>
        <div className="glass-container">
          <h2>All Users</h2>
          <div className="list-container">
            {users.map(user => (
              <div key={user.id} className="list-item">
                <div>
                  <strong>{user.name}</strong>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>{user.email}</p>
                </div>
                <span style={{ padding: '5px 10px', background: 'rgba(74, 144, 226, 0.2)', borderRadius: '15px' }}>
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
