import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteExpense }) {
  if (!expenses.length) {
    return (
      <section className="empty-state" aria-live="polite">
        <h3>No expenses yet</h3>
        <p>Add your first expense to start tracking where your money goes.</p>
      </section>
    );
  }

  return (
    <section className="expense-list" aria-live="polite">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onDeleteExpense={onDeleteExpense}
        />
      ))}
    </section>
  );
}

export default ExpenseList;
