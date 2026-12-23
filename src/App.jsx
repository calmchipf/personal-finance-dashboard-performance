import { useState } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import Transactions from './features/transactions/Transactions';
import Dashboard from './features/dashboard/Dashboard';
import Settings from './features/settings/Settings';

function Layout() {
  const [page, setPage] = useState(() =>
    new URLSearchParams(window.location.search).get('page') === 'transactions' ? 'Transactions' : 'Dashboard'
  );
  const { budget, theme } = useSettings();
  return (
    <div className={'app ' + theme}><main>
      <h1>Personal Finance</h1>
      <nav>{['Dashboard', 'Transactions', 'Settings'].map(name =>
        <button key={name} onClick={() => setPage(name)}>{name}</button>
      )}</nav>
      {page === 'Dashboard' ? <Dashboard budget={budget} /> : page === 'Transactions' ? <Transactions /> : <Settings />}
    </main></div>
  );
}
export default function App() {
  return <SettingsProvider><TransactionProvider><Layout /></TransactionProvider></SettingsProvider>;
}
