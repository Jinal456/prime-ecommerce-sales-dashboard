import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatCount } from '../utils/metrics.js';
import '../styles/Pagination.css';

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
  isLoading,
}) {
  const hasItems = totalItems > 0;
  const rangeStart = hasItems ? startIndex + 1 : 0;
  const rangeEnd = hasItems ? endIndex : 0;

  return (
    <div className="pagination-bar">
      <div className="pagination-bar__meta">
        <p className="pagination-bar__summary">
          {isLoading
            ? 'Loading transactions…'
            : hasItems
              ? `Showing ${formatCount(rangeStart)}–${formatCount(rangeEnd)} of ${formatCount(totalItems)} transactions`
              : 'Showing 0 transactions'}
        </p>
        <p className="pagination-bar__scroll-hint">
          Scroll table horizontally to view all columns
        </p>
      </div>

      <nav className="pagination-controls" aria-label="Transaction table pagination">
        <button
          type="button"
          className="pagination-button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isLoading || currentPage <= 1}
        >
          <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
          <span>Previous</span>
        </button>

        <span className="pagination-controls__page" aria-live="polite">
          Page {formatCount(currentPage)} of {formatCount(totalPages)}
        </span>

        <button
          type="button"
          className="pagination-button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isLoading || currentPage >= totalPages}
        >
          <span>Next</span>
          <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
