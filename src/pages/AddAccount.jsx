import React, { useContext } from 'react';
import { BankContext } from '../context/BankContext.jsx';
import AccountForm from '../components/AccountForm.jsx';
import AccountsStatus from '../components/AccountsStatus.jsx';

export default function AddAccount() {
  const { numberOfAccounts } = useContext(BankContext);

  return (
    <main className="wrap">
      <AccountsStatus>
        <p className="muted">Currently managing {numberOfAccounts} accounts.</p>
        <AccountForm />
      </AccountsStatus>
    </main>
  );
}
