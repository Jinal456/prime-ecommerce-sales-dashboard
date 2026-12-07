import React from 'react';
import { RotateCcw } from 'lucide-react';
import SearchBar from './SearchBar.jsx';
import CategoryFilter from './CategoryFilter.jsx';
import StatusFilter from './StatusFilter.jsx';
import '../styles/FilterToolbar.css';

export default function FilterToolbar({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onClearFilters,
  hasActiveFilters,
  disabled,
}) {
  const trimmedSearch = searchQuery.trim();
  const activeBadges = [];

  if (trimmedSearch) {
    activeBadges.push({ key: 'search', label: `Order ID: "${trimmedSearch}"` });
  }
  if (selectedCategory !== 'All') {
    activeBadges.push({ key: 'category', label: `Category: ${selectedCategory}` });
  }
  if (selectedStatus !== 'All') {
    activeBadges.push({ key: 'status', label: `Status: ${selectedStatus}` });
  }

  return (
    <div className="filter-toolbar" role="region" aria-label="Filter transactions">
      <div className="filter-toolbar__controls">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          disabled={disabled}
        />

        <CategoryFilter
          categories={categories}
          value={selectedCategory}
          onChange={onCategoryChange}
          disabled={disabled}
        />

        <StatusFilter
          value={selectedStatus}
          onChange={onStatusChange}
          disabled={disabled}
        />

        <button
          type="button"
          className="clear-filters-button"
          onClick={onClearFilters}
          disabled={disabled || !hasActiveFilters}
        >
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
          <span>Clear All Filters</span>
        </button>
      </div>

      {hasActiveFilters && (
        <div className="active-filters" aria-live="polite">
          <span className="active-filters__label">Active filters:</span>
          <div className="active-filters__list">
            {activeBadges.map((badge) => (
              <span key={badge.key} className="active-filter-chip">
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
