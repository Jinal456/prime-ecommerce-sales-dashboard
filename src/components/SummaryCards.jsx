import React from 'react';
import { IndianRupee, Receipt, RotateCcw, ShoppingBag } from 'lucide-react';
import SummaryCard from './SummaryCard.jsx';
import { formatCount, formatINR } from '../utils/metrics.js';
import '../styles/SummaryCards.css';

export default function SummaryCards({
  metrics,
  isLoading,
  selectedStatus,
  onSelectStatus,
}) {
  const isPaidSelected = selectedStatus === 'Paid';
  const isRefundedSelected = selectedStatus === 'Refunded';

  const cards = [
    {
      id: 'paid-revenue',
      label: 'Paid Revenue',
      value: formatINR(metrics.paidRevenue),
      hint: isPaidSelected
        ? `${formatCount(metrics.paidOrders)} paid orders · Active filter`
        : `${formatCount(metrics.paidOrders)} paid orders · Filter Paid`,
      icon: IndianRupee,
      targetStatus: 'Paid',
      isToggle: true,
      isActive: isPaidSelected,
      actionLabel: isPaidSelected
        ? 'Currently filtering Paid orders. Click to show all statuses'
        : 'Click to filter Paid orders',
    },
    {
      id: 'total-orders',
      label: 'Total Orders',
      value: formatCount(metrics.totalOrders),
      hint:
        selectedStatus !== 'All'
          ? 'Click to clear status filter'
          : 'All recorded orders',
      icon: ShoppingBag,
      targetStatus: 'All',
      isToggle: false,
      isActive: false,
      actionLabel: 'Click to show all order statuses',
    },
    {
      id: 'average-paid-order',
      label: 'Average Paid Order',
      value: formatINR(metrics.averagePaidOrder),
      hint: isPaidSelected
        ? 'Mean paid order · Active filter'
        : 'Mean paid order · Filter Paid',
      icon: Receipt,
      targetStatus: 'Paid',
      isToggle: true,
      isActive: isPaidSelected,
      actionLabel: isPaidSelected
        ? 'Currently filtering Paid orders. Click to show all statuses'
        : 'Click to filter Paid orders',
    },
    {
      id: 'refunded-orders',
      label: 'Refunded Orders',
      value: formatCount(metrics.refundedOrders),
      hint: isRefundedSelected
        ? 'Excluded from revenue · Active filter'
        : 'Excluded from revenue · Filter Refunded',
      icon: RotateCcw,
      targetStatus: 'Refunded',
      isToggle: true,
      isActive: isRefundedSelected,
      actionLabel: isRefundedSelected
        ? 'Currently filtering Refunded orders. Click to show all statuses'
        : 'Click to filter Refunded orders',
    },
  ];

  return (
    <section className="summary-section" aria-label="Sales summary metrics">
      <div className="summary-grid">
        {cards.map((card) => (
          <SummaryCard
            key={card.id}
            label={card.label}
            value={card.value}
            hint={card.hint}
            icon={card.icon}
            isLoading={isLoading}
            isActive={card.isActive}
            isToggle={card.isToggle}
            actionLabel={card.actionLabel}
            disabled={isLoading}
            onClick={() => onSelectStatus(card.targetStatus)}
          />
        ))}
      </div>
    </section>
  );
}
