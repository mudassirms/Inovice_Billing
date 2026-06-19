# H M Traders - Billing & Inventory Management (React)

This is a React (Vite) conversion of the original single-file HTML/JS billing app.

## Structure
- `src/context/AppContext.jsx` — global state (customers, products, invoices, auth, invoice draft) via React Context
- `src/utils/numToWords.js` — number-to-words helper for invoice totals
- `src/components/Layout.jsx` — sidebar navigation layout
- `src/components/InvoicePreview.jsx` — printable invoice preview
- `src/pages/LoginPage.jsx` — login screen (admin / admin123)
- `src/pages/DashboardPage.jsx` — stats + recent invoices
- `src/pages/InvoiceListPage.jsx` — all invoices table
- `src/pages/InvoicePage.jsx` — create new invoice with live preview
- `src/pages/CustomersPage.jsx` — customer list + add form
- `src/pages/ProductsPage.jsx` — product list + add form
- `src/App.jsx` — routes (react-router-dom)

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Login
- Username: `admin`
- Password: `admin123`
