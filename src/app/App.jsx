import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryPanel from "../components/SummaryPanel";
import { usePersistentExpenses } from "../hooks/usePersistentExpenses";

function App() {
  const { expenses, addExpense, deleteExpense } = usePersistentExpenses();

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">PERSONAL FINANCE</p>
        <h1>Expense Command Center</h1>
        <p>
          Track every spending decision with clarity, speed, and a cleaner financial
          routine.
        </p>
      </header>

      <SummaryPanel expenses={expenses} />

      <section className="panel">
        <div className="panel-title-row">
          <h2>Add New Expense</h2>
        </div>
        <ExpenseForm onAddExpense={addExpense} />
      </section>

      <section className="panel">
        <div className="panel-title-row">
          <h2>Recent Expenses</h2>
        </div>
        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
      </section>
    </main>
  );
}

export default App;
