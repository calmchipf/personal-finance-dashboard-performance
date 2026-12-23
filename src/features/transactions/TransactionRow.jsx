import { memo } from 'react';
import { money } from '../../shared/finance';

function TransactionRow({ transaction: t, onDelete, index }) {
  return (
    <tr data-transaction-row aria-rowindex={index + 2}>
      <td>{t.date}</td>
      <td>{t.title}</td>
      <td>{t.category}</td>
      <td>{t.type === 'expense' ? '-' : '+'}{money(t.amount)}</td>
      <td><button onClick={() => onDelete(t.id)}>Delete</button></td>
    </tr>
  );
}

export default memo(TransactionRow);