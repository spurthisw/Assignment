# Customer Rewards Program (React + Vite)

This project is a React JS application (Vite) that calculates customer reward points from transaction history. It demonstrates dynamic customer selection, month/year filtering, a 3-month window calculation, unit tests, logging, and a local mock API.

---

## Key behaviour

- Reward logic:
  - 2 points for every $1 over $100 in a transaction
  - 1 point for every $1 between $50 and $100

- 3-month window behaviour (important):
  - When the UI loads it defaults to the latest available months from the data (recent 3 months).
  - When you select a Month + Year, the app now shows the **three months immediately BEFORE** the selected month (exclude-selected). This is cross-year aware — e.g. selecting Jan 2024 will show Oct 2023, Nov 2023, Dec 2023.

---

## Important files

- `public/data/transactions.json` — mock dataset (3 customers across 2021–2025). Includes whole numbers, fractional amounts, and edge values for comprehensive testing.
- `src/components/CustomerList/customerList.jsx` — customer selector + pagination
- `src/components/CustomerDetails/customerDetails.jsx` — month/year filters, 3-month window logic, rewards aggregation, and transactions list
- `src/components/Transactions/transactions.jsx` — renders transactions and per-transaction reward points
- `src/utils/rewardCalculator.js` — reward calculation logic (unit-tested)
- `src/context/rewardContext.jsx` — loads mock data with simulated async API call

---

## Tests

- Tests run with Vitest (configured via `package.json`):

```powershell
npm install
npm test
```

- The repository includes at least 3 positive and 3 negative tests covering whole numbers and fractional values for the reward calculation. See `tests/rewardCalculator.test.js`.

---

## Run the app

Install and start:

```powershell
npm install
npm run dev
```

Open the local Vite URL printed in the terminal.

---

## Notes & next steps

- The month dropdown lists JAN–DEC per the requirements. When a month/year is chosen the UI shows the three months immediately BEFORE that selection.


1. Screenshots included in this repo:

The repository already contains three screenshots in `src/screenshots/`:

- `src/screenshots/OutputForCustomer_1.png`
- `src/screenshots/OutputForCustomer_2.png`
- `src/screenshots/OutputForCustomer_3.png`

## Screenshots

### Customer 1
![Output for Customer 1](public/screenshots/OutputForCustomer_1.png)

### Customer 2
![Output for Customer 2](public/screenshots/OutputForCustomer_2.png)

### Customer 3
![Output for Customer 3](public/screenshots/OutputForCustomer_3.png)
```


This project is a **React JS application built using Vite** that calculates customer reward points based on their spending patterns.  
It includes **dynamic customer selection, monthly/yearly filters, pagination, unit tests, logging, and mock API simulation** using a local JSON file.

---

# Features

### Reward Points Logic  
A customer earns:
- **2 points** for every **$1 spent over $100**
- **1 point** for every **$1 spent between $50–$100**

Example:  
$120 purchase = `2×20 + 1×50 = 90 points`

### Customer Panel  
- Dynamic list of customers  
- Pagination (5 customers per page)  
- Select customer to view reward summary  
- View rewards:
  - Per transaction  
  - Per month  
  - Total rewards  

### Filters  
- Month dropdown (JAN–DEC)  
- Year dropdown (2025–2021)  
- Default → **Last 3 months**  
- If no data exists → *"No transactions"* message  

### Mock API  
- Data stored locally at:  
  `public/data/transactions.json`  
- Simulates async API with loading + error handling  

###  Unit Testing  
- Jest + React Testing Library  
- **3 positive + 3 negative test cases**  
- Fractional value test included  

###  Logging  
- Implemented using **Pino**  
- Logs API loading, component selections, etc.

###  Styling  
- Styled Components  
- Responsive UI  
- Clean folder separation  


