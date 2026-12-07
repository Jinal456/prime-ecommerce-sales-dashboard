import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, disabled }) {
  return (
    <div className="search-field" role="search">
      <label htmlFor="order-id-search" className="sr-only">
        Search by Order ID
      </label>
      <Search
        size={16}
        strokeWidth={2}
        className="search-field__icon"
        aria-hidden="true"
      />
      <input
        id="order-id-search"
        type="text"
        className="search-field__input"
        placeholder="Search Order ID (e.g. PR-1240)"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button
          type="button"
          className="search-field__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          disabled={disabled}
        >
          <X size={15} strokeWidth={2.2} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
