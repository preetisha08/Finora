function MonthlyInsights({ transactions }) {
  const now = new Date();

  const monthlyTransactions = transactions.filter((transaction) => {
    const transactionDate = new Date(transaction.date);

    return (
      transactionDate.getMonth() === now.getMonth() &&
      transactionDate.getFullYear() === now.getFullYear()
    );
  });

  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlyExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlySavings = monthlyIncome - monthlyExpenses;

  const savingsRate =
    monthlyIncome > 0 ? ((monthlySavings / monthlyIncome) * 100).toFixed(1) : 0;

  const expenseCategories = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((categories, transaction) => {
      categories[transaction.category] =
        (categories[transaction.category] || 0) + transaction.amount;

      return categories;
    }, {});

  const topExpenseCategory =
    Object.entries(expenseCategories).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "No expenses";

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="content-card insights-section">
      <div className="section-heading">
        <div>
          <p className="section-label">MONTHLY SNAPSHOT</p>
          <h2>This Month</h2>
        </div>

        <span className="section-period">
          {now.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>

      <div className="insights-grid">
        <article className="insight-item">
          <span className="insight-dot income-dot"></span>
          <p>Income</p>
          <strong>{formatCurrency(monthlyIncome)}</strong>
        </article>

        <article className="insight-item">
          <span className="insight-dot expense-dot"></span>
          <p>Expenses</p>
          <strong>{formatCurrency(monthlyExpenses)}</strong>
        </article>

        <article className="insight-item">
          <span className="insight-dot savings-dot"></span>
          <p>Savings</p>
          <strong>{formatCurrency(monthlySavings)}</strong>
        </article>

        <article className="insight-item">
          <span className="insight-dot rate-dot"></span>
          <p>Savings Rate</p>
          <strong>{savingsRate}%</strong>
        </article>

        <article className="insight-item">
          <span className="insight-dot category-dot"></span>
          <p>Top Spending</p>
          <strong>{topExpenseCategory}</strong>
        </article>
      </div>
    </section>
  );
}

export default MonthlyInsights;
