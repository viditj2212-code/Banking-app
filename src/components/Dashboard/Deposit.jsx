
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { updateUser } from '../../utils/localStorage';

const Deposit = () => {
  const navigate = useNavigate();
  const { user, updateUserData } = useContext(AuthContext);

  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!description) {
      setError('Please enter a description');
      return;
    }

    const depositAmount = parseFloat(amount);

    if (depositAmount > 999999999) {
      setError('Maximum deposit amount is ₹999,999,999');
      return;
    }

    const newTransaction = {
      id: user.transactions.length + 1,
      type: 'credit',
      amount: depositAmount,
      description: description,
      date: new Date().toISOString()
    };

    const newBalance = user.balance + depositAmount;

    const updatedTransactions = [...user.transactions, newTransaction];

    const updatedData = {
      balance: newBalance,
      transactions: updatedTransactions
    };

    updateUser(user.email, updatedData);

    updateUserData(updatedData);

    setSuccess(`Successfully deposited ₹${depositAmount.toFixed(2)}`);

    setAmount('');
    setDescription('');

    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="transaction-container">
      <h1>Deposit Money</h1>
      <p className="subtitle">Add money to your account</p>

      <div className="current-balance">
        <span>Current Balance:</span>
        <span className="balance">₹{user?.balance?.toFixed(2) || '0.00'}</span>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            step="0.01"
            min="1"
            max="999999999"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount to deposit"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Salary, Gift, etc."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Deposit Money
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/dashboard')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Deposit;

