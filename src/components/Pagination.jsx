function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;

  const { currentPage, totalPages, totalRecords, limit, hasNextPage, hasPreviousPage } = pagination;

  const from = totalRecords === 0 ? 0 : (currentPage - 1) * limit + 1;
  const to   = Math.min(currentPage * limit, totalRecords);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const visiblePages = pages.filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
  );

  const withEllipsis = [];
  let prev = null;
  for (const p of visiblePages) {
    if (prev !== null && p - prev > 1) withEllipsis.push('…');
    withEllipsis.push(p);
    prev = p;
  }

  return (
    <div className="pagination-wrap">
      <span className="pagination-info">
        {totalRecords === 0
          ? 'No records'
          : `Showing ${from}–${to} of ${totalRecords} student${totalRecords !== 1 ? 's' : ''}`}
      </span>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            className="page-btn"
            type="button"
            disabled={!hasPreviousPage}
            onClick={() => onPageChange(1)}
            title="First page"
          >
            <i className="bi bi-chevron-double-left" />
          </button>
          <button
            className="page-btn"
            type="button"
            disabled={!hasPreviousPage}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <i className="bi bi-chevron-left" />
            Prev
          </button>

          {withEllipsis.map((item, i) =>
            item === '…' ? (
              <span key={`ellipsis-${i}`} style={{ padding: '0 4px', color: 'var(--ink-4)', fontSize: 12 }}>
                …
              </span>
            ) : (
              <button
                key={item}
                className={`page-btn ${item === currentPage ? 'active' : ''}`}
                type="button"
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            )
          )}

          <button
            className="page-btn"
            type="button"
            disabled={!hasNextPage}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
            <i className="bi bi-chevron-right" />
          </button>
          <button
            className="page-btn"
            type="button"
            disabled={!hasNextPage}
            onClick={() => onPageChange(totalPages)}
            title="Last page"
          >
            <i className="bi bi-chevron-double-right" />
          </button>
        </div>
      )}
    </div>
  );
}

export default Pagination;
