import { categories } from '../shared/finance';

function generateTransactions() {
  let seed = 42;
  function random(max) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * max);
  }

  const descriptions = {
    Housing: ['Rent', 'Utilities', 'Internet'],
    Food: ['Groceries', 'Cafe', 'Restaurant'],
    Transport: ['Bus', 'Taxi', 'Fuel'],
    Shopping: ['Clothes', 'Electronics', 'Household items'],
    Other: ['Pharmacy', 'Subscription', 'Entertainment']
  };

  return Array.from({ length: 10000 }, (_, i) => {
    const type = i % 12 === 0 ? 'income' : 'expense';
    const category = type === 'income' ? 'Income' : categories[random(categories.length)];
    const choices = type === 'income' ? ['Salary', 'Bonus', 'Freelance'] : descriptions[category];
    const title = choices[random(choices.length)];
    const amount = type === 'income' ? 80000 + random(320001) : 500 + random(59951);
    const month = String(1 + random(12)).padStart(2, '0');
    const day = String(1 + random(28)).padStart(2, '0');

    return { id: 'seed-' + (i + 1), title, type, category, amount, date: '2026-' + month + '-' + day };
  });
}

export async function getTransactions(fail = false) {
  await new Promise(resolve => setTimeout(resolve, 700));
  if (fail) throw new Error('Mock API request failed');
  return generateTransactions();
}
