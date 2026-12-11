import React, { useContext, useState } from 'react';
import { BankContext } from '../context/BankContext.jsx';

export default function AccountCard({ account }) {
  const { deleteAccount } = useContext(BankContext);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function handleDelete() {
    setDeleting(true);
    setError('');
    try {
      await deleteAccount(account.id);
    } catch {
      setError('Could not delete the account. Please try again.');
      setDeleting(false);
    }
  }

  return (
    <article className="card">
      <span className="badge">{account.accountType}</span>
      <h3>{account.customerName}</h3>
      <p>Account number</p>
      <strong className="number">{account.accountNumber}</strong>
      <button type="button" className="delete" disabled={deleting} onClick={handleDelete}>
        {deleting ? 'Deleting…' : 'Delete account'}
      </button>
      {error && <p role="alert" className="error">{error}</p>}
    </article>
  );
}
