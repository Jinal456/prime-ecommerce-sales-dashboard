const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const countFormatter = new Intl.NumberFormat('en-IN');

/**
 * Format a numeric amount in Indian Rupees (INR) with proper grouping.
 * Returns a non-breaking currency string, defaulting to ₹0 for invalid inputs.
 */
export function formatINR(amount) {
  const numericAmount = Number.isFinite(amount) ? amount : 0;
  return inrFormatter.format(numericAmount);
}

/**
 * Format an integer count with Indian number grouping.
 */
export function formatCount(count) {
  const numericCount = Number.isFinite(count) ? count : 0;
  return countFormatter.format(numericCount);
}

/**
 * Calculate summary metrics dynamically from transaction records.
 * Each record represents one order; refunded amounts are excluded from paid revenue.
 *
 * @param {Array<{status: string, amount: number}>} transactions
 * @returns {{
 *   paidRevenue: number,
 *   totalOrders: number,
 *   averagePaidOrder: number,
 *   refundedOrders: number,
 *   paidOrders: number
 * }}
 */
export function calculateSummaryMetrics(transactions) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return {
      paidRevenue: 0,
      totalOrders: 0,
      averagePaidOrder: 0,
      refundedOrders: 0,
      paidOrders: 0,
    };
  }

  let paidRevenue = 0;
  let paidOrders = 0;
  let refundedOrders = 0;

  for (const transaction of transactions) {
    if (transaction?.status === 'Paid') {
      const amount = Number(transaction.amount);
      if (Number.isFinite(amount)) {
        paidRevenue += amount;
      }
      paidOrders += 1;
    } else if (transaction?.status === 'Refunded') {
      refundedOrders += 1;
    }
  }

  const totalOrders = transactions.length;
  const averagePaidOrder = paidOrders > 0 ? paidRevenue / paidOrders : 0;

  return {
    paidRevenue,
    totalOrders,
    averagePaidOrder,
    refundedOrders,
    paidOrders,
  };
}
