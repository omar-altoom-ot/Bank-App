import React, { useContext } from 'react';
import { BankContext } from '../context/BankContext.jsx';

export default function AccountsStatus({ children }) {
  const { loadStatus, retryLoad } = useContext(BankContext);

  if (loadStatus === 'loading') return <p role="status">Loading accounts…</p>;
  if (loadStatus === 'error') {
    return (
      <div>
        <p role="alert" className="error">Could not load accounts. Check that JSON Server is running.</p>
        <button type="button" onClick={retryLoad}>Retry</button>
      </div>
    );
  }
  return children;
}
