import { formatCurrency } from "../utils/currency";

function ExpenseItem({ expense, onDeleteExpense }) {
  return (
    <article className="expense-item">
      <div className="expense-item__meta">
        <p className="expense-item__category">{expense.category}</p>
        <h3>{expense.title}</h3>
        <p>{new Date(expense.date).toLocaleDateString()}</p>
      </div>

      <div className="expense-item__actions">
        <strong>{formatCurrency(expense.amount)}</strong>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDeleteExpense(expense.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}

export default ExpenseItem;
