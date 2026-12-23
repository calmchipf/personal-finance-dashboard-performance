import { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import LoadState from '../../shared/LoadState';
import TransactionsView from './TransactionsView';
import { selectTransactions, getMonths } from './transactionFilters';

export default function Transactions() {
  const { rows, status, error, load, add, remove } = useTransactions();
  const [filter, setFilter] = useState('all');
  const [selectedMonth, setMonth] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('date');
  const [showHelp, setShowHelp] = useState(false);

  const visible = selectTransactions(rows, selectedMonth, filter, query, sort);
  const months = getMonths(rows);

  return (
    <LoadState status={status} error={error} onRetry={load}>
      <TransactionsView
        rows={visible} total={rows.length} months={months}
        filter={filter} setFilter={setFilter}
        selectedMonth={selectedMonth} setMonth={setMonth}
        query={query} setQuery={setQuery} sort={sort} setSort={setSort}
        showHelp={showHelp} setShowHelp={setShowHelp}
        onAdd={add} onDelete={id => remove(id)} onFail={() => load(true)}
      />
    </LoadState>
  );
}
