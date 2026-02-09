
import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Passbook = () => {
  const { user } = useContext(AuthContext);

  const transactions = user?.transactions?.slice().reverse() || [];

  return (
    <div className="passbook-container">
      <h1>Passbook</h1>
      <p className="subtitle">Complete transaction history</p>

      <div className="passbook-summary">
        <div className="summary-item">
          <span className="summary-label">Current Balance</span>
          <span className="summary-value">₹{user?.balance?.toFixed(2) || '0.00'}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Transactions</span>
          <span className="summary-value">{transactions.length}</span>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="no-transactions">
          <p>No transactions found</p>
        </div>
      ) : (
        <div className="passbook-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{new Date(transaction.date).toLocaleString()}</td>
                  <td>{transaction.description}</td>
                  <td>
                    <span className={`badge ${transaction.type}`}>
                      {transaction.type === 'credit' ? 'Credit' : 'Debit'}
                    </span>
                  </td>
                  <td className={`amount ${transaction.type}`}>
                    {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Passbook;

