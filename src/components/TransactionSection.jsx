import React, { useMemo, useState } from 'react';
import FilterToolbar from './FilterToolbar.jsx';
import TransactionTable from './TransactionTable.jsx';
import Pagination from './Pagination.jsx';
import {
  DEFAULT_SORT,
  PAGE_SIZE,
  paginateTransactions,
  sortTransactions,
} from '../utils/transactions.js';
import '../styles/TransactionTable.css';

export default function TransactionSection({
  transactions,
  isLoading,
  error,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onClearFilters,
  hasActiveFilters,
  currentPage,
  onPageChange,
}) {
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT);

  const handleSort = (columnKey) => {
    setSortConfig((prev) => {
      if (prev.key === columnKey) {
        return {
          key: columnKey,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return {
        key: columnKey,
        direction: 'asc',
      };
    });
    onPageChange(1);
  };

  const sortedTransactions = useMemo(
    () => sortTransactions(transactions, sortConfig),
    [transactions, sortConfig]
  );

  const pagination = useMemo(
    () => paginateTransactions(sortedTransactions, currentPage, PAGE_SIZE),
    [sortedTransactions, currentPage]
  );

  const handlePageChange = (nextPage) => {
    const clampedPage = Math.min(Math.max(1, nextPage), pagination.totalPages);
    onPageChange(clampedPage);
  };

  if (error) {
    return null;
  }

  return (
    <section
      className="transaction-section"
      aria-labelledby="transaction-history-heading"
    >
      <div className="transaction-card">
        <div className="transaction-card__header">
          <h2 id="transaction-history-heading" className="transaction-card__title">
            Transaction History
          </h2>
          <p className="transaction-card__subtitle">
            Review and manage your recent sales transactions.
          </p>
        </div>

        <FilterToolbar
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          selectedStatus={selectedStatus}
          onStatusChange={onStatusChange}
          onClearFilters={onClearFilters}
          hasActiveFilters={hasActiveFilters}
          disabled={isLoading}
        />

        <TransactionTable
          transactions={pagination.items}
          sortConfig={sortConfig}
          onSort={handleSort}
          isLoading={isLoading}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={onClearFilters}
        />

        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          onPageChange={handlePageChange}
          isLoading={isLoading}
        />
      </div>
    </section>
  );
}
