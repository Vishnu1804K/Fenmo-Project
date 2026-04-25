import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { LayoutDashboard, Wallet } from 'lucide-react';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('date_desc');

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter) params.append('category', categoryFilter);
      if (sortOrder) params.append('sort', sortOrder);
      
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${API_URL}/api/expenses?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch expenses');
      const data = await response.json();
      setExpenses(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [categoryFilter, sortOrder]);

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const totalsByCategory = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  return (
    <div className="app-container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
          <Wallet size={40} color="#818cf8" />
          <h1>FinanceFlow</h1>
        </div>
        <p className="subtitle">Track your expenses with precision and style</p>
      </header>

      <div className="total-card card">
        <div>
          <p className="total-label">Total Expenses</p>
          <span className="subtitle">Currently showing {expenses.length} entries</span>
        </div>
        <div className="total-value">
          ₹{(totalAmount / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </div>
      </div>


      <div className="main-content">
        <div className="card" style={{ marginBottom: '1rem' }}>
          <ExpenseForm onExpenseAdded={fetchExpenses} />
        </div>

        <div className="card">
          <div className="controls">
            <div style={{ flex: 1 }}>
              <label>Category</label>
              <select 
                value={categoryFilter} 
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Utilities">Utilities</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label>Sort</label>
              <select 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="date_desc">Newest First</option>
                <option value="date_asc">Oldest First</option>
              </select>
            </div>
          </div>

          {error && <div className="error-banner">{error}</div>}
          
          <ExpenseList 
            expenses={expenses} 
            loading={loading} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;
