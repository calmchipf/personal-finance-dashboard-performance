import { memo } from 'react';
import TransactionRow from './TransactionRow';

function TransactionTable({ rows, onDelete, viewportRef }) {
  return (
    <div className="transaction-viewport" id="transaction-viewport" ref={viewportRef}>
      <table className="transaction-table" aria-rowcount={rows.length + 1}>
        <colgroup><col style={{ width: '17%' }} /><col style={{ width: '27%' }} />
          <col style={{ width: '20%' }} /><col style={{ width: '23%' }} /><col style={{ width: '13%' }} /></colgroup>
        <thead><tr>{['Date', 'Description', 'Category', 'Amount', 'Action'].map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((t, index) =>
            <TransactionRow key={t.id} index={index} transaction={t} onDelete={onDelete} />
          )}
        </tbody>
      </table>
    </div>
  );
}

export default memo(TransactionTable);
