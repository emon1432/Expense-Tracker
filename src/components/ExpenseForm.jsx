import { useMemo, useState } from "react";

const categories = ["Food", "Transport", "Shopping", "Bills", "Health", "General"];

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const canSubmit = useMemo(() => {
    return title.trim().length > 1 && Number(amount) > 0;
  }, [title, amount]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    onAddExpense({
      id: typeof crypto !== "undefined" ? crypto.randomUUID() : Date.now(),
      title,
      amount: Number(amount),
      category,
      date,
    });

    setTitle("");
    setAmount("");
    setCategory("General");
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="expense-title">Title</label>
        <input
          id="expense-title"
          name="title"
          type="text"
          placeholder="Coffee with client"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="field field-inline-group">
        <div className="field">
          <label htmlFor="expense-amount">Amount</label>
          <input
            id="expense-amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="expense-category">Category</label>
          <select
            id="expense-category"
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="expense-date">Date</label>
          <input
            id="expense-date"
            name="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
      </div>

      <button className="primary-btn" type="submit" disabled={!canSubmit}>
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;
