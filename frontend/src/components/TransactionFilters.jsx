const categories = [
  "All",
  "Salary",
  "Freelance",
  "Investment",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

function TransactionFilters({
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
}) {
  const clearFilters = () => {
    setSearchTerm("");
    setTypeFilter("all");
    setCategoryFilter("All");
  };

  return (
    <section className="content-card filters-section">
      <div className="section-heading filters-heading">
        <div>
          <p className="section-label">SMART SEARCH</p>
          <h2>Find Transactions</h2>
        </div>

        <button
          className="clear-filter-button"
          type="button"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </div>

      <div className="filters-grid">
        <div className="search-field">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search by transaction title..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default TransactionFilters;
