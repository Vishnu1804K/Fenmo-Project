import React from 'react';
import { Calendar, Utensils, Car, ShoppingBag, Clapperboard, Zap, HelpCircle } from 'lucide-react';

const CATEGORY_ICONS = {
  'Food': Utensils,
  'Transport': Car,
  'Shopping': ShoppingBag,
  'Entertainment': Clapperboard,
  'Utilities': Zap,
  'Other': HelpCircle
};

function ExpenseList({ expenses, loading }) {
  if (loading && expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="loading-spinner" style={{ borderTopColor: 'var(--primary)' }}></div>
        <p>Syncing your finances...</p>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions yet. Start your journey!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense, index) => {
        const Icon = CATEGORY_ICONS[expense.category] || HelpCircle;
        return (
          <div 
            key={expense.id} 
            className="expense-item animate-in" 
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="expense-icon-wrapper">
              <Icon size={20} />
            </div>
            <div className="expense-info">
              <h3>{expense.description}</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span className="expense-date">
                  <Calendar size={12} style={{ marginRight: '0.4rem' }} />
                  {new Date(expense.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short'
                  })}
                </span>
                <span className="expense-category">{expense.category}</span>
              </div>
            </div>
            <div className="expense-amount">
              ₹{(expense.amount / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ExpenseList;
