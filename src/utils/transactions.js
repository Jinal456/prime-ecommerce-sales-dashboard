export const DEFAULT_SORT = {
  key: 'date',
  direction: 'desc',
};

export const PAGE_SIZE = 10;

export const STATUS_OPTIONS = ['Paid', 'Pending', 'Refunded'];

/**
 * Derive unique sorted category names from transaction records.
 */
export function extractCategories(transactions) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return [];
  }

  const categorySet = new Set();
  for (const transaction of transactions) {
    if (typeof transaction?.category === 'string' && transaction.category.trim()) {
      categorySet.add(transaction.category.trim());
    }
  }

  return Array.from(categorySet).sort((a, b) =>
    a.localeCompare(b, 'en', { sensitivity: 'base' })
  );
}

/**
 * Filter transactions using combined AND logic across Order ID search,
 * category, and status filters.
 */
export function filterTransactions(
  transactions,
  { searchQuery = '', selectedCategory = 'All', selectedStatus = 'All' } = {}
) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return [];
  }

  const normalizedQuery = String(searchQuery).trim().toLowerCase();

  return transactions.filter((transaction) => {
    if (normalizedQuery) {
      const idText = String(transaction?.id ?? '').toLowerCase();
      if (!idText.includes(normalizedQuery)) {
        return false;
      }
    }

    if (selectedCategory !== 'All' && transaction?.category !== selectedCategory) {
      return false;
    }

    if (selectedStatus !== 'All' && transaction?.status !== selectedStatus) {
      return false;
    }

    return true;
  });
}

const textCollator = new Intl.Collator('en', {
  sensitivity: 'base',
  numeric: false,
});

const idCollator = new Intl.Collator('en', {
  sensitivity: 'base',
  numeric: true,
});

function compareDates(dateA, dateB) {
  const timeA = Date.parse(dateA);
  const timeB = Date.parse(dateB);

  if (Number.isFinite(timeA) && Number.isFinite(timeB)) {
    return timeA - timeB;
  }

  return String(dateA ?? '').localeCompare(String(dateB ?? ''));
}

function compareByColumn(a, b, key) {
  switch (key) {
    case 'quantity':
    case 'amount':
      return Number(a[key]) - Number(b[key]);
    case 'date':
      return compareDates(a.date, b.date);
    case 'id':
      return idCollator.compare(String(a.id ?? ''), String(b.id ?? ''));
    case 'category':
    case 'status':
    default:
      return textCollator.compare(String(a[key] ?? ''), String(b[key] ?? ''));
  }
}

/**
 * Deterministically sort transactions by the active column and direction.
 * Equal values fall back to date descending, then Order ID descending.
 */
export function sortTransactions(transactions, sortConfig = DEFAULT_SORT) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return [];
  }

  const { key, direction } = sortConfig;
  const multiplier = direction === 'asc' ? 1 : -1;

  return [...transactions].sort((a, b) => {
    const primary = compareByColumn(a, b, key);
    if (primary !== 0) {
      return primary * multiplier;
    }

    if (key !== 'date') {
      const dateTie = compareDates(a.date, b.date);
      if (dateTie !== 0) {
        return -dateTie;
      }
    }

    return -idCollator.compare(String(a.id ?? ''), String(b.id ?? ''));
  });
}

/**
 * Compute paginated slice and metadata from sorted transactions.
 */
export function paginateTransactions(transactions, page, pageSize = PAGE_SIZE) {
  const totalItems = Array.isArray(transactions) ? transactions.length : 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const items = Array.isArray(transactions)
    ? transactions.slice(startIndex, endIndex)
    : [];

  return {
    items,
    currentPage,
    totalPages,
    totalItems,
    startIndex,
    endIndex,
  };
}
