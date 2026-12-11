import React, { createContext, useEffect, useState } from 'react';
import { api } from '../api.js';

export const BankContext = createContext(null);

export function BankProvider({ children }) {
  const [accounts, setAccounts] = useState([]);
  const [loadStatus, setLoadStatus] = useState('loading');
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAccounts() {
      try {
        const { data } = await api.get('/accounts', { signal: controller.signal });
        if (controller.signal.aborted) return;
        setAccounts(data);
        setLoadStatus('ready');
      } catch {
        if (!controller.signal.aborted) setLoadStatus('error');
      }
    }

    loadAccounts();
    return () => controller.abort();
  }, [loadAttempt]);

  function retryLoad() {
    setLoadStatus('loading');
    setLoadAttempt(attempt => attempt + 1);
  }

  async function addAccount(account) {
    const { data } = await api.post('/accounts', account);
    setAccounts(previous => [...previous, data]);
  }

  async function deleteAccount(id) {
    await api.delete(`/accounts/${encodeURIComponent(id)}`);
    setAccounts(previous => previous.filter(account => account.id !== id));
  }

  return (
    <BankContext.Provider value={{
      accounts,
      numberOfAccounts: accounts.length,
      loadStatus,
      retryLoad,
      addAccount,
      deleteAccount,
    }}>
      {children}
    </BankContext.Provider>
  );
}
