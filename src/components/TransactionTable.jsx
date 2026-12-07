import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import TransactionRow from './TransactionRow.jsx';

const COLUMNS = [
  { key: 'id', label: 'Order ID' },
  { key: 'date', label: 'Date' },
  { key: 'category', label: 'Category' },
  { key: 'status', label: 'Status' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'amount', label: 'Amount' },
];

function getSortIcon(isActive, direction) {
  if (!isActive) {
    return <ArrowUpDown size={14} strokeWidth={2} aria-hidden="true" />;
  }
  return direction === 'asc' ? (
    <ArrowUp size={14} strokeWidth={2.2} aria-hidden="true" />
  ) : (
    <ArrowDown size={14} strokeWidth={2.2} aria-hidden="true" />
  );
}

export default function TransactionTable({
  transactions,
  sortConfig,
  onSort,
  isLoading,
  hasActiveFilters = false,
  onClearFilters,
}) {
  return (
    <div className="transaction-table-scroll" role="region" aria-label="Transaction records table" tabIndex={0}>
      <table className="transaction-table">
        <thead>
          <tr>
            {COLUMNS.map((column) => {
              const isActive = sortConfig.key === column.key;
              const ariaSort = isActive
                ? sortConfig.direction === 'asc'
                  ? 'ascending'
                  : 'descending'
                : 'none';
              const nextDirectionLabel =
                isActive && sortConfig.direction === 'asc'
                  ? 'descending'
                  : 'ascending';

              return (
                <th key={column.key} scope="col" aria-sort={ariaSort}>
                  <button
                    type="button"
                    className={`sort-button${isActive ? ' sort-button--active' : ''}`}
                    onClick={() => onSort(column.key)}
                    aria-label={`Sort by ${column.label} ${nextDirectionLabel}`}
                  >
                    <span>{column.label}</span>
                    <span className="sort-button__icon">
                      {getSortIcon(isActive, sortConfig.direction)}
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={COLUMNS.length} className="transaction-table__state">
                Loading transactions…
              </td>
            </tr>
          ) : transactions.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className="transaction-table__state">
                <div className="transaction-table__empty">
                  <p className="transaction-table__empty-text">
                    {hasActiveFilters
                      ? 'No transactions match the current search or filter criteria.'
                      : 'No transactions found.'}
                  </p>
                  {hasActiveFilters && onClearFilters && (
                    <button
                      type="button"
                      className="transaction-table__empty-action"
                      onClick={onClearFilters}
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
