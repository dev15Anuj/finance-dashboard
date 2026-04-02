export default function TransactionsPage({
  txns,
  filtered,
  categories,
  search,
  filterType,
  filterCat,
  sortBy,
  onSearch,
  onFilterType,
  onFilterCat,
  onSortBy,
  onAdd,
  onEdit,
  onDelete,
  onExport,
  role,
  fmt,
}) {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Transactions</div>
        </div>
        <div className="page-actions">
          {role === "admin" && (
            <button type="button" className="btn-primary" onClick={onAdd}>
              + Add
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={onExport}>
            ↓ CSV
          </button>
        </div>
      </div>

      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="Search transactions..."
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
        <select
          className="filter-select"
          value={filterType}
          onChange={(event) => onFilterType(event.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="filter-select"
          value={filterCat}
          onChange={(event) => onFilterCat(event.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
        <select
          className="filter-select"
          value={sortBy}
          onChange={(event) => onSortBy(event.target.value)}
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      <div className="txn-table">
        <div className="txn-header">
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span>Type</span>
          <span className="amount-column">Amount</span>
          {role === "admin" && <span>Actions</span>}
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <div>No transactions found</div>
            <div className="empty-text">Try adjusting your filters</div>
          </div>
        ) : (
          filtered.map((txn) => (
            <div key={txn.id} className="txn-row">
              <span>
                {new Date(txn.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                })}
              </span>
              <span className="txn-description">{txn.description}</span>
              <span>
                <span className="cat-badge">{txn.category}</span>
              </span>
              <span>
                <span className={`badge badge-${txn.type}`}>{txn.type}</span>
              </span>
              <span className="amount-column" style={{ textAlign: "right" }}>
                {txn.type === "income" ? "+" : "-"}
                {fmt(txn.amount)}
              </span>
              {role === "admin" && (
                <div className="action-btns">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onEdit(txn)}
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    className="icon-btn del"
                    onClick={() => onDelete(txn.id)}
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="table-footer">
        Showing {filtered.length} of {txns.length} transactions
      </div>
    </>
  );
}
