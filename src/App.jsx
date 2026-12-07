import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import TransactionSection from './components/TransactionSection.jsx';
import { calculateSummaryMetrics } from './utils/metrics.js';
import { extractCategories, filterTransactions } from './utils/transactions.js';

export default function App() {
  const [transactions, setTransactions] = useState(null);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${import.meta.env.BASE_URL}data/transactions.json`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load transaction data.');
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Unexpected transaction data format.');
        }
        setTransactions(data);
        setError('');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load transaction data.');
        }
      });

    return () => controller.abort();
  }, []);

  const isLoading = transactions === null && !error;

  const categories = useMemo(
    () => extractCategories(transactions),
    [transactions]
  );

  const filteredTransactions = useMemo(
    () =>
      filterTransactions(transactions, {
        searchQuery,
        selectedCategory,
        selectedStatus,
      }),
    [transactions, searchQuery, selectedCategory, selectedStatus]
  );

  const metrics = useMemo(
    () => calculateSummaryMetrics(filteredTransactions),
    [filteredTransactions]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All';

  const handleSearchChange = (nextQuery) => {
    setSearchQuery(nextQuery);
    setCurrentPage(1);
  };

  const handleCategoryChange = (nextCategory) => {
    setSelectedCategory(nextCategory);
    setCurrentPage(1);
  };

  const handleStatusChange = (nextStatus) => {
    setSelectedStatus(nextStatus);
    setCurrentPage(1);
  };

  const handleCardStatusToggle = (targetStatus) => {
    setSelectedStatus((prev) => {
      if (targetStatus === 'All') {
        return 'All';
      }
      return prev === targetStatus ? 'All' : targetStatus;
    });
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setCurrentPage(1);
  };

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard-main">
        <div className="overview-header">
          <h1 className="overview-header__title">Sales overview</h1>
          <p className="overview-header__subtitle">
            November 2026 &bull; Transaction activity
          </p>
        </div>

        {error && (
          <div className="status-banner status-banner--error" role="alert">
            {error}
          </div>
        )}

        <SummaryCards
          metrics={metrics}
          isLoading={isLoading}
          selectedStatus={selectedStatus}
          onSelectStatus={handleCardStatusToggle}
        />

        <TransactionSection
          transactions={filteredTransactions}
          isLoading={isLoading}
          error={error}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedStatus={selectedStatus}
          onStatusChange={handleStatusChange}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </main>
    </div>
  );
}
