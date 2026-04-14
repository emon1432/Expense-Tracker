# Expense Tracker

A modern and responsive expense tracking app built with React + Vite.

## Features

- Add expenses with title, amount, category, and date.
- Persistent storage using localStorage.
- Summary dashboard for total spend, current month spend, entry count, and top category.
- Mobile-friendly interface with a custom visual style system.

## Project Structure

```text
src/
	app/
		App.jsx                # Page composition and app shell
	components/
		ExpenseForm.jsx        # Expense input form
		ExpenseItem.jsx        # Single expense card
		ExpenseList.jsx        # Expense list and empty state
		SummaryPanel.jsx       # Dashboard metrics
	hooks/
		usePersistentExpenses.js  # Local storage backed expense state
	styles/
		globals.css            # Global design system and UI styles
	utils/
		currency.js            # Shared currency formatter
	main.jsx                 # Entry point
```

## Scripts

- `npm run dev` for local development.
- `npm run build` for production build.
- `npm run preview` to preview build output.

## Notes

- Existing legacy expense records are normalized automatically when loaded.
- The design is intentionally expressive while staying lightweight and fast.
