import React from 'react';

export default function SummaryCard({
  label,
  value,
  hint,
  icon: Icon,
  isLoading,
  isActive = false,
  isToggle = false,
  actionLabel,
  onClick,
  disabled = false,
}) {
  const ariaLabel = `${label}: ${isLoading ? 'Loading' : value}${actionLabel ? `. ${actionLabel}` : ''}`;

  return (
    <button
      type="button"
      className={`summary-card${isActive ? ' summary-card--active' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isToggle ? isActive : undefined}
      aria-label={ariaLabel}
    >
      <div className="summary-card__header">
        <span className="summary-card__label">{label}</span>
        {Icon && (
          <span className="summary-card__icon" aria-hidden="true">
            <Icon size={18} strokeWidth={1.85} />
          </span>
        )}
      </div>

      <div className="summary-card__value">
        {isLoading ? '—' : value}
      </div>

      {hint && <div className="summary-card__hint">{hint}</div>}
    </button>
  );
}
