import { deleteTransaction } from "../services/transactionService";

function TransactionList({
  transactions,
  onTransactionChanged,
  onEditTransaction,
}) {
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?",
    );

    if (!confirmed) return;

    try {
      await deleteTransaction(id);
      onTransactionChanged();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete transaction.");
    }
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="content-card history-section">
      <div className="section-heading">
        <div>
          <p className="section-label">MONEY MOVEMENT</p>
          <h2>Transaction History</h2>
        </div>

        <span className="section-period">
          {transactions.length}{" "}
          {transactions.length === 1 ? "Record" : "Records"}
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="transaction-empty">
          <div className="empty-icon">₹</div>
          <h3>No transactions found</h3>
          <p>
            Add a new transaction or clear your filters to see your records.
          </p>
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <article
              className={`transaction-item ${transaction.type}`}
              key={transaction._id}
            >
              <div className="transaction-type-icon">
                {transaction.type === "income" ? "↑" : "↓"}
              </div>

              <div className="transaction-details">
                <div className="transaction-title-row">
                  <h3>{transaction.title}</h3>

                  <span className="category-badge">{transaction.category}</span>
                </div>

                <div className="transaction-meta">
                  <span>
                    {new Date(transaction.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>

                  {transaction.note && (
                    <>
                      <span className="meta-divider">•</span>
                      <span className="transaction-note">
                        {transaction.note}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="transaction-right">
                <strong className="transaction-amount">
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </strong>

                <div className="transaction-actions">
                  <button
                    className="edit-button"
                    type="button"
                    onClick={() => onEditTransaction(transaction)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => handleDelete(transaction._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default TransactionList;
