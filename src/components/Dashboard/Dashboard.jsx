
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const recentTransactions = user?.transactions?.slice(-5).reverse() || [];

  const formatBalance = (balance) => {
    if (!Number.isFinite(balance)) return '₹0.00';

    if (balance >= 1_000) {
      const compact = new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2,
      }).format(balance);
      return `₹${compact}`;
    }

    return `₹${balance.toFixed(2)}`;
  };

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      <div className="balance-card">
        <h3>Account Balance</h3>
        <div className="balance-amount">{formatBalance(user?.balance)}</div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button
            className="action-btn deposit-btn"
            onClick={() => navigate('/deposit')}
          >
            💰 Deposit Money
          </button>
          <button
            className="action-btn withdraw-btn"
            onClick={() => navigate('/withdraw')}
          >
            💵 Withdraw Money
          </button>
          <button
            className="action-btn passbook-btn"
            onClick={() => navigate('/passbook')}
          >
            📖 View Passbook
          </button>
        </div>
      </div>

      <div className="recent-transactions">
        <h3>Recent Transactions</h3>
        {recentTransactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          <div className="transaction-list">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className={`transaction-item ${transaction.type}`}
              >
                <div className="transaction-info">
                  <span className="transaction-desc">{transaction.description}</span>
                  <span className="transaction-date">
                    {new Date(transaction.date).toLocaleDateString()}
                  </span>
                </div>
                <div className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="account-info">
        <h3>Account Information</h3>
        <div className="info-item">
          <span className="info-label">Name:</span>
          <span className="info-value">{user?.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">{user?.email}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Total Transactions:</span>
          <span className="info-value">{user?.transactions?.length || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

