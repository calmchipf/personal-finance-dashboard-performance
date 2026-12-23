import { useState, useRef } from 'react';
import { categories, month } from '../../shared/finance';
import TransactionTable from './TransactionTable';

export default function TransactionsView({
  rows, total, months, filter, setFilter, selectedMonth, setMonth,
  query, setQuery, sort, setSort, showHelp, setShowHelp, onAdd, onDelete, onFail
}) {
  const [type, setType] = useState('expense');
  const viewportRef = useRef(null);

  function changeFilter(setter, value) {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
    setter(value);
  }

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = data.get('title').trim();
    const amount = Number(data.get('amount'));
    if (!title || !Number.isSafeInteger(amount) || amount <= 0) return;
    onAdd({ title, amount, type, category: type === 'income' ? 'Income' : data.get('category'), date: data.get('date') });
    form.reset();
    setType('expense');
  }

  return (
    <section>
      <h2>Transactions</h2>
      <form onSubmit={submit}>
        <label>Description <input name="title" required /></label>
        <label>Amount (KZT) <input name="amount" type="number" min="1" step="1" required /></label>
        <label>Type <select value={type} onChange={e => setType(e.target.value)}>
          <option value="expense">Expense</option><option value="income">Income</option>
        </select></label>
        {type === 'expense' && <label>Category <select name="category">
          {categories.map(c => <option key={c}>{c}</option>)}
        </select></label>}
        <label>Date <input name="date" type="date" defaultValue={month() + '-01'} required /></label>
        <button>Add transaction</button>
      </form>
      <div className="controls">
        <label>Month <select value={selectedMonth} onChange={e => changeFilter(setMonth, e.target.value)}>
          <option value="all">All months</option>
          {selectedMonth !== 'all' && !months.includes(selectedMonth) && <option>{selectedMonth}</option>}
          {months.map(m => <option key={m}>{m}</option>)}
        </select></label>
        <label>Filter <select value={filter} onChange={e => changeFilter(setFilter, e.target.value)}>
          <option value="all">All</option><option value="income">Income</option><option value="expense">Expenses</option>
        </select></label>
        <label>Search <input value={query} onChange={e => changeFilter(setQuery, e.target.value)} /></label>
        <label>Sort <select value={sort} onChange={e => changeFilter(setSort, e.target.value)}>
          <option value="date">Latest date</option><option value="amount">Highest amount</option>
        </select></label>
      </div>
      <div className="transaction-help">
        <button id="toggle-help" onClick={() => setShowHelp(!showHelp)}>
          {showHelp ? 'Hide' : 'Show'} table help
        </button>
        {showHelp && <span>Filter or sort the records, then scroll through the results.</span>}
      </div>
      <p>{rows.length.toLocaleString()} of {total.toLocaleString()} transactions</p>
      <TransactionTable
        rows={rows} onDelete={onDelete} viewportRef={viewportRef}
      />
      {!rows.length && <p>No transactions found.</p>}
      <p><button onClick={onFail}>Simulate API error (resets demo data on retry)</button></p>
    </section>
  );
}
