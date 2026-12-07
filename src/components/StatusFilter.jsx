import React from 'react';
import { STATUS_OPTIONS } from '../utils/transactions.js';

export default function StatusFilter({ value, onChange, disabled }) {
  return (
    <div className="filter-select-wrap">
      <label htmlFor="status-filter" className="sr-only">
        Filter by status
      </label>
      <select
        id="status-filter"
        className="filter-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
      >
        <option value="All">All Statuses</option>
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </div>
  );
}
