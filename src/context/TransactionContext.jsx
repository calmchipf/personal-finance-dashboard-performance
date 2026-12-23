import { createContext, useContext, useEffect, useReducer, useRef, useCallback } from 'react';
import { getTransactions } from '../services/transactionApi';
const TransactionContext = createContext(null);
const initial = { rows: [], status: 'loading', error: '' };
function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, status: 'loading', error: '' };
    case 'success': return { rows: action.rows, status: 'success', error: '' };
    case 'error': return { ...state, status: 'error', error: action.error };
    case 'add': return { ...state, rows: [...state.rows, action.row] };
    case 'delete': return { ...state, rows: state.rows.filter(t => t.id !== action.id) };
    default: return state;
  }
}
export function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const request = useRef(0);
  async function load(fail = false) {
    const id = ++request.current;
    dispatch({ type: 'loading' });
    try {
      const rows = await getTransactions(fail);
      if (id === request.current) dispatch({ type: 'success', rows });
    } catch (error) {
      if (id === request.current) dispatch({ type: 'error', error: error.message });
    }
  }
  useEffect(() => { load(); return () => { request.current++; }; }, []);
  const add = useCallback(row => dispatch({ type: 'add', row: { ...row, id: crypto.randomUUID() } }), []);
  const remove = useCallback(id => dispatch({ type: 'delete', id }), []);
  return <TransactionContext.Provider value={{ ...state, load, add, remove }}>{children}</TransactionContext.Provider>;
}
export function useTransactions() { return useContext(TransactionContext); }
