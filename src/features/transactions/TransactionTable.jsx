import { memo, useState } from 'react';
import TransactionRow from './TransactionRow';

const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 520;
const HEADER_HEIGHT = 40;
const BUFFER = 5;

function TransactionTable({ rows, onDelete, viewportRef }) {
  const [scrollTop, setScrollTop] = useState(0);
  const bodyHeight = VIEWPORT_HEIGHT - HEADER_HEIGHT;
  const maxScroll = Math.max(0, rows.length * ROW_HEIGHT - bodyHeight);
  const offset = Math.min(scrollTop, maxScroll);
  const start = Math.max(0, Math.floor(offset / ROW_HEIGHT) - BUFFER);
  const end = Math.min(rows.length, Math.ceil((offset + bodyHeight) / ROW_HEIGHT) + BUFFER);
  const topSpace = start * ROW_HEIGHT;
  const bottomSpace = (rows.length - end) * ROW_HEIGHT;

  return (
    <div className="transaction-viewport" id="transaction-viewport" ref={viewportRef}
      onScroll={e => setScrollTop(e.currentTarget.scrollTop)}>
      <table className="transaction-table" aria-rowcount={rows.length + 1}>
        <colgroup><col style={{ width: '17%' }} /><col style={{ width: '27%' }} />
          <col style={{ width: '20%' }} /><col style={{ width: '23%' }} /><col style={{ width: '13%' }} /></colgroup>
        <thead><tr>{['Date', 'Description', 'Category', 'Amount', 'Action'].map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {topSpace > 0 && <tr className="spacer" aria-hidden="true"><td colSpan={5} style={{ height: topSpace }} /></tr>}
          {rows.slice(start, end).map((t, i) =>
            <TransactionRow key={t.id} index={start + i} transaction={t} onDelete={onDelete} />
          )}
          {bottomSpace > 0 && <tr className="spacer" aria-hidden="true"><td colSpan={5} style={{ height: bottomSpace }} /></tr>}
        </tbody>
      </table>
    </div>
  );
}

export default memo(TransactionTable);
