import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { BankContext } from '../context/BankContext.jsx';
export default function Header() {
  const { numberOfAccounts } = useContext(BankContext);
  return <header><div className="wrap top"><div><span className="eyebrow">ACCOUNT MANAGEMENT</span><h1>Bank App</h1></div><div className="count">Total accounts <strong>{numberOfAccounts}</strong></div></div><nav className="wrap nav"><NavLink end to="/">Home</NavLink><NavLink to="/add-account">Add Account</NavLink><NavLink to="/about">About</NavLink></nav></header>;
}
