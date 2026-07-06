import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionFilters from "../components/TransactionFilters";
import TransactionList from "../components/TransactionList";
import FinancialCharts from "../components/FinancialCharts";
import MonthlyInsights from "../components/MonthlyInsights";
import {
  getTransactions,
  getFinancialSummary,
} from "../services/transactionService";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    currentBalance: 0,
    transactionCount: 0,
  });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [transactionsData, summaryData] = await Promise.all([
        getTransactions(),
        getFinancialSummary(),
      ]);

      setTransactions(transactionsData);
      setSummary(summaryData);
    } catch (error) {
      setError("Unable to load your financial data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === "all" || transaction.type === typeFilter;

    const matchesCategory =
      categoryFilter === "All" || transaction.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  if (loading) {
    return (
      <div className="page-state">
        <div className="loader"></div>
        <p>Preparing your financial dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-state">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={fetchDashboardData}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">F</div>

          <div>
            <h1>Finora</h1>
            <p>Personal Finance Tracker</p>
          </div>
        </div>

        <div className="topbar-date">
          <span>Financial Overview</span>
          <strong>
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </strong>
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR FINANCIAL SPACE</p>
            <h2>See where your money goes.</h2>
            <p>
              Track every transaction, understand your spending, and build
              better financial habits.
            </p>
          </div>

          <div className="transaction-count">
            <span>{summary.transactionCount}</span>
            <p>Total Transactions</p>
          </div>
        </section>

        <section className="summary-grid">
          <article className="summary-card balance-card">
            <div className="summary-icon">₹</div>
            <p>Current Balance</p>
            <h3>{formatCurrency(summary.currentBalance)}</h3>
            <span>Your available balance</span>
          </article>

          <article className="summary-card income-card">
            <div className="summary-icon">↑</div>
            <p>Total Income</p>
            <h3>{formatCurrency(summary.totalIncome)}</h3>
            <span>Money flowing in</span>
          </article>

          <article className="summary-card expense-card">
            <div className="summary-icon">↓</div>
            <p>Total Expenses</p>
            <h3>{formatCurrency(summary.totalExpenses)}</h3>
            <span>Money flowing out</span>
          </article>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-main">
            <MonthlyInsights transactions={transactions} />

            <FinancialCharts transactions={transactions} summary={summary} />

            <TransactionFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
            />

            <TransactionList
              transactions={filteredTransactions}
              onTransactionChanged={fetchDashboardData}
              onEditTransaction={setEditingTransaction}
            />
          </div>

          <aside className="dashboard-sidebar">
            <TransactionForm
              onTransactionChanged={fetchDashboardData}
              editingTransaction={editingTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          </aside>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
