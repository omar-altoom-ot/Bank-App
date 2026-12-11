import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { BankContext } from '../context/BankContext.jsx';
import AccountCard from './AccountCard.jsx';
import AccountsStatus from './AccountsStatus.jsx';

export default function Main() {
  const { accounts } = useContext(BankContext);

  return (
    <main className="wrap">
      <div className="section-heading">
        <h2>Customer accounts</h2>
        <Link className="action" to="/add-account">+ Add account</Link>
      </div>
      <AccountsStatus>
        {accounts.length ? (
          <div className="grid">
            {accounts.map(account => <AccountCard key={account.id} account={account} />)}
          </div>
        ) : <p>No accounts yet. Add one to get started.</p>}
      </AccountsStatus>
    </main>
  );
}
