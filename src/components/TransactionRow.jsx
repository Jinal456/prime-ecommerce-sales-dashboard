import React from 'react';
import { formatCount, formatINR } from '../utils/metrics.js';

const STATUS_CLASS_MAP = {
  Paid: 'status-badge--paid',
  Pending: 'status-badge--pending',
  Refunded: 'status-badge--refunded',
};

export default function TransactionRow({ transaction }) {
  const statusClass = STATUS_CLASS_MAP[transaction.status] || 'status-badge--neutral';

  return (
    <tr className="transaction-table__row">
      <td className="transaction-table__cell transaction-table__cell--id">
        {transaction.id}
      </td>
      <td className="transaction-table__cell transaction-table__cell--date">
        {transaction.date}
      </td>
      <td className="transaction-table__cell">{transaction.category}</td>
      <td className="transaction-table__cell">
        <span className={`status-badge ${statusClass}`}>
          {transaction.status}
        </span>
      </td>
      <td className="transaction-table__cell transaction-table__cell--numeric">
        {formatCount(transaction.quantity)}
      </td>
      <td className="transaction-table__cell transaction-table__cell--numeric transaction-table__cell--amount">
        {formatINR(transaction.amount)}
      </td>
    </tr>
  );
}
