import { formatCurrency } from "../utils/currency";

function SummaryPanel({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const thisMonth = new Date().getMonth();

  const monthlyTotal = expenses
    .filter((item) => new Date(item.date).getMonth() === thisMonth)
    .reduce((sum, item) => sum + item.amount, 0);

  const categoryTotals = expenses.reduce((accumulator, item) => {
    const key = item.category || "General";
    accumulator[key] = (accumulator[key] || 0) + item.amount;
    return accumulator;
  }, {});

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <section className="summary-grid" aria-label="Expense summary">
      <article className="summary-card">
        <p>Total Spend</p>
        <h2>{formatCurrency(total)}</h2>
      </article>

      <article className="summary-card">
        <p>This Month</p>
        <h2>{formatCurrency(monthlyTotal)}</h2>
      </article>

      <article className="summary-card">
        <p>Expenses Logged</p>
        <h2>{expenses.length}</h2>
      </article>

      <article className="summary-card">
        <p>Top Category</p>
        <h2>{topCategory ? topCategory[0] : "-"}</h2>
      </article>
    </section>
  );
}

export default SummaryPanel;
