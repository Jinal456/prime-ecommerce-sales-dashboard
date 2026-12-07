# Prime Ecommerce Store India — Sales Console

## 1. Project Overview

The **Prime Ecommerce Store India — Sales Console** is an internal sales operations dashboard built for reviewing November 2026 order activity in Indian Rupees (INR). It presents live summary metrics derived from the transaction dataset alongside an interactive, searchable, filterable, sortable, and paginated transaction history table.

---

## 2. Key Features

- **Dynamic Summary Metrics:** Paid Revenue, Total Orders, Average Paid Order, and Refunded Orders calculated dynamically from the currently filtered dataset.
- **Interactive Metric Card Filtering:** Clicking summary cards toggles status filters (`Paid`, `Refunded`, or clearing to `All`) while preserving active search and category filters.
- **Combined AND Filtering:** Trimmed, case-insensitive Order ID search, dynamic category filter, and status filter working together seamlessly.
- **Multi-Column Sorting:** Ascending and descending sorting across all six table columns with deterministic tie-breaking (`Date` descending, then `Order ID` descending).
- **Pagination:** Fixed `10` records per page with `Previous` / `Next` navigation, range summary, and automatic reset to page `1` when filters or sorting change.
- **Responsive & Accessible UI:** Clean 4/2/1-column card grid, locally scrollable mobile table without page-level horizontal overflow, keyboard focus states, and `aria-sort` / `aria-pressed` semantics.

---

## 3. Technology Stack

- **React 18** (`18.3.1`)
- **Vite 6** (`6.4.1`)
- **JavaScript (ES6+)**
- **CSS3** (modular component stylesheets with CSS custom properties)
- **Lucide React** (`^1.88.0`)

---

## 4. Project Structure

```text
starter/
├── public/
│   ├── data/
│   │   └── transactions.json     # 240 November 2026 mock order records (INR)
│   └── prime-mark.svg            # Prime brand mark
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx
│   │   ├── FilterToolbar.jsx
│   │   ├── Header.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatusFilter.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── TransactionRow.jsx
│   │   ├── TransactionSection.jsx
│   │   └── TransactionTable.jsx
│   ├── styles/
│   │   ├── FilterToolbar.css
│   │   ├── Header.css
│   │   ├── Pagination.css
│   │   ├── SummaryCards.css
│   │   └── TransactionTable.css
│   ├── utils/
│   │   ├── metrics.js
│   │   └── transactions.js
│   ├── App.jsx
│   ├── base.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## 5. Dashboard Components

- `Header.jsx`: Top brand bar featuring `public/prime-mark.svg`, **Prime Ecommerce / Sales Console** title, and internal operations context.
- `SummaryCards.jsx` & `SummaryCard.jsx`: Four accessible `<button>` cards displaying dynamic INR and count metrics, active filter indicators, and status toggle behavior.
- `FilterToolbar.jsx`, `SearchBar.jsx`, `CategoryFilter.jsx`, & `StatusFilter.jsx`: Search input by Order ID, category dropdown derived from JSON records, status dropdown, `Clear All Filters` button, and active filter chips.
- `TransactionSection.jsx`, `TransactionTable.jsx`, & `TransactionRow.jsx`: Six-column table (`Order ID`, `Date`, `Category`, `Status`, `Quantity`, `Amount`) with sortable headers, status text badges (`Paid`, `Pending`, `Refunded`), loading state, and empty state with quick filter reset.
- `Pagination.jsx`: Displays visible range, total filtered count, `Page X of Y` indicator, and `Previous` / `Next` controls.

---

## 6. Data Source and Metric Calculations

The application fetches `public/data/transactions.json` at runtime (`240` records, one record per order, whole-rupee integer amounts, no customer personal data). All calculations live in `src/utils/metrics.js` (`calculateSummaryMetrics`, `formatINR`, `formatCount`):

- **Paid Revenue:** Sum of `amount` for records where `status === 'Paid'`. Pending and Refunded amounts are excluded.
- **Total Orders:** Total count of currently filtered records.
- **Average Paid Order:** `Paid Revenue / count(Paid)` formatted in INR (`₹0` when there are zero Paid orders, avoiding `NaN`).
- **Refunded Orders:** Count of currently filtered records where `status === 'Refunded'`.

All currency values use `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })`.

---

## 7. Search and Filtering Logic

Filtering lives in `src/utils/transactions.js` (`extractCategories`, `filterTransactions`) and is memoized in `App.jsx`:

- **Order ID Search:** Trims leading/trailing whitespace and performs case-insensitive substring matching on `id` (e.g., `" pr-1240 "` matches `PR-1240`).
- **Category Filter:** Options (`Electronics`, `Fashion`, `Home`, `Office`) are derived dynamically from `transactions.json`; defaults to `All Categories`.
- **Status Filter:** Options `All Statuses`, `Paid`, `Pending`, `Refunded`; defaults to `All Statuses`.
- **Combined AND Logic:** Search, Category, and Status combine with `AND` logic into a single `filteredTransactions` array.
- **Summary Card Toggles:**
  - Clicking **Paid Revenue** or **Average Paid Order** selects `Paid` (clicking again returns to `All Statuses`).
  - Clicking **Refunded Orders** selects `Refunded` (clicking again returns to `All Statuses`).
  - Clicking **Total Orders** clears the status filter back to `All Statuses`.
  - All card clicks preserve active Search and Category filters and reset pagination to page `1`.
- **Clear All Filters:** Resets Search, Category, Status, and Page `1`, restoring all `240` records and unfiltered metrics.

---

## 8. Sorting and Pagination

Sorting and pagination utilities live in `src/utils/transactions.js` (`sortTransactions`, `paginateTransactions`):

- **Default Sort:** `Date` descending, with `Order ID` descending as deterministic tie-breaker.
- **Sortable Columns:**
  - `Order ID` (natural case-insensitive text sort)
  - `Date` (chronological timestamp sort)
  - `Category` & `Status` (case-insensitive text sort)
  - `Quantity` & `Amount` (numeric sort)
- **Header Behavior:** Clicking an inactive column sorts ascending; clicking the active column toggles ascending/descending, updates `aria-sort`, and resets pagination to page `1`.
- **Pagination:** Slices `10` records per page (`24` pages unfiltered), clamps page indices safely when filtered counts shrink, and preserves horizontal scroll within `.transaction-table-scroll` on narrow viewports.

---

## 9. Installation Instructions

Prerequisites: **Node.js 22 LTS** (or Node 18+) and **npm**.

```bash
npm install
```

---

## 10. Local Development

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173/`).

---

## 11. Production Build

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

You can also inspect the production bundle locally with:

```bash
npm run preview
```

---

## 12. Deployment Instructions

The application is static-host ready (Vercel, Netlify, or similar static hosting) using the contents of this repository (`starter/`):

- **Root Directory:** `starter` (repository root)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** None required (uses bundled static `public/data/transactions.json`).

---

## 13. Testing and Verification

Verified against `public/data/transactions.json`, Node utility assertions, `npm run build`, and live headless Chromium browser testing across `1440×900`, `768×900`, and `390×844` viewports:

- **Unfiltered Baseline (`240` records):** Paid Revenue `₹6,11,679` (`160` Paid orders), Total Orders `240`, Average Paid Order `₹3,823`, Refunded Orders `22`. Default sort displays `2026-11-30` (`PR-1240`, `PR-1210`, `PR-1180`, …), `10` rows on Page 1 of `24`.
- **Search & Empty State:** `" pr-1240 "` matched `1` record (`PR-1240`, `Office`, `Pending`, `₹4,995`; metrics `₹0` / `1` / `₹0` / `0`). `"PR-9999"` rendered the empty state with `₹0` / `0` / `₹0` / `0` metrics (no `NaN`) and `Page 1 of 1`.
- **Combined AND Filters & Sorting:** `Electronics` + `Paid` returned `50` records (`₹2,07,706`, `₹4,154` avg, `0` refunded); `"PR-12"` + `Electronics` + `Paid` returned `9` records (`₹28,225`, `₹3,136` avg, `0` refunded) with verified ascending/descending numeric `Amount` sorting (`₹499`–`₹7,497`).
- **Interactive Card Toggling:** Under Category `Home` (`58` total), clicking **Paid Revenue** / **Average Paid Order** toggled `Paid` (`40` records, `₹1,26,692`, `₹3,167`), clicking **Refunded Orders** toggled `Refunded` (`2` records, `₹0`, `₹0`), and clicking **Total Orders** cleared status while preserving `Home` and search (`"PR-12"` + `Home` + `Paid` = `6` records, `₹20,486`, `₹3,414`). **Clear All Filters** restored all `240` records.
- **Responsive & Console Checks:** Zero page-level horizontal overflow across `1440×900`, `768×900`, and `390×844`; mobile table scrolls locally inside `.transaction-table-scroll`; zero console errors or warnings observed.
- **Production Build (`npm run build`):** Exited with code `0` (`dist/index.html`, CSS, and JS bundles generated cleanly).
