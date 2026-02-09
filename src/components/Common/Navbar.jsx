
import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>🏦 My Bank</h2>
      </div>

      {isAuthenticated && (
        <div className="navbar-menu">
          <button onClick={() => navigate('/dashboard')} className="nav-link">
            Dashboard
          </button>
          <button onClick={() => navigate('/passbook')} className="nav-link">
            Passbook
          </button>
          <button onClick={() => navigate('/deposit')} className="nav-link">
            Deposit
          </button>
          <button onClick={() => navigate('/withdraw')} className="nav-link">
            Withdraw
          </button>

          <div className="navbar-user">
            <span>Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

