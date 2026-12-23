export function selectTransactions(rows, selectedMonth, filter, query, sort) {
  const search = query.trim().toLowerCase();
  return rows.filter(t =>
    (selectedMonth === 'all' || t.date.startsWith(selectedMonth)) &&
    (filter === 'all' || t.type === filter) &&
    (!search || (t.title + ' ' + t.category).toLowerCase().includes(search))
  ).sort((a, b) => {
    if (sort === 'amount') return b.amount - a.amount || a.id.localeCompare(b.id);
    return b.date.localeCompare(a.date) || a.id.localeCompare(b.id);
  });
}

export function getMonths(rows) {
  return [...new Set(rows.map(t => t.date.slice(0, 7)))].sort().reverse();
}
