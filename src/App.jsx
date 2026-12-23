import { useState, lazy, Suspense } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import Dashboard from './features/dashboard/Dashboard';
const Transactions = lazy(() => import('./features/transactions/Transactions'));
const Settings = lazy(() => import('./features/settings/Settings'));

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
      <Suspense fallback={<p role="status">Loading feature...</p>}>
        {page === 'Dashboard' ? <Dashboard budget={budget} /> : page === 'Transactions' ? <Transactions /> : <Settings />}
      </Suspense>
    </main></div>
  );
}
export default function App() {
  return <SettingsProvider><TransactionProvider><Layout /></TransactionProvider></SettingsProvider>;
}
