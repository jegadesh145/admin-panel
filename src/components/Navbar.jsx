import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">Admin Panel</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/home" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/users" className={({isActive}) => isActive ? 'active' : ''}>Users</NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({isActive}) => isActive ? 'active' : ''}>Products</NavLink>
        </li>
        <li>
          <NavLink to="/orders" className={({isActive}) => isActive ? 'active' : ''}>Orders</NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={({isActive}) => isActive ? 'active' : ''}>Settings</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
