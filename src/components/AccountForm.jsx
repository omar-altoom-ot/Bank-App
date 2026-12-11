import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BankContext } from '../context/BankContext.jsx';

export default function AccountForm() {
  const { accounts, addAccount } = useContext(BankContext);
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountType, setAccountType] = useState('Savings');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const name = customerName.trim();
    const number = accountNumber.trim();
    if (!name || !/^\d{6}$/.test(number)) {
      setError('Enter a customer name and a six-digit account number.');
      return;
    }
    if (accounts.some(account => account.accountNumber === number)) {
      setError('This account number already exists.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      await addAccount({ customerName: name, accountNumber: number, accountType });
      navigate('/');
    } catch {
      setError('Could not save the account. Please try again.');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a new account</h2>
      <div className="fields">
        <label>
          Customer name
          <input required value={customerName} onChange={event => setCustomerName(event.target.value)} />
        </label>
        <label>
          Account number
          <input required inputMode="numeric" maxLength={6} value={accountNumber}
            onChange={event => setAccountNumber(event.target.value)} />
        </label>
        <label>
          Account type
          <select value={accountType} onChange={event => setAccountType(event.target.value)}>
            <option>Savings</option>
            <option>Student accounts</option>
            <option>Current</option>
          </select>
        </label>
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Add account'}</button>
      </div>
      {error && <p role="alert" className="error">{error}</p>}
    </form>
  );
}
