import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CHART_COLORS = [
  "#2f7659",
  "#d96c57",
  "#c99a4a",
  "#8f7a66",
  "#6f8f7d",
  "#b97964",
  "#7d7467",
  "#9c8560",
];

function FinancialCharts({ transactions, summary }) {
  const incomeExpenseData = [
    { name: "Income", amount: summary.totalIncome },
    { name: "Expenses", amount: summary.totalExpenses },
  ];

  const expenseByCategory = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((categories, transaction) => {
      const existingCategory = categories.find(
        (item) => item.name === transaction.category,
      );

      if (existingCategory) {
        existingCategory.amount += transaction.amount;
      } else {
        categories.push({
          name: transaction.category,
          amount: transaction.amount,
        });
      }

      return categories;
    }, []);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className="content-card analytics-section">
      <div className="section-heading">
        <div>
          <p className="section-label">VISUAL BREAKDOWN</p>
          <h2>Financial Analytics</h2>
        </div>

        <span className="section-period">All Time</span>
      </div>

      <div className="charts-grid">
        <article className="chart-panel">
          <div className="chart-heading">
            <h3>Income vs Expenses</h3>
            <p>Compare your total cash flow</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={incomeExpenseData}
              margin={{ top: 10, right: 10, left: 25, bottom: 0 }}
            >
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={80}
                tickFormatter={(value) => `₹${value.toLocaleString("en-IN")}`}
              />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar
                dataKey="amount"
                fill="#2f7659"
                radius={[8, 8, 0, 0]}
                maxBarSize={70}
              />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="chart-panel">
          <div className="chart-heading">
            <h3>Expenses by Category</h3>
            <p>Understand where your money goes</p>
          </div>

          {expenseByCategory.length === 0 ? (
            <div className="chart-empty">
              <span>₹</span>
              <p>Add expenses to unlock category insights.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={48}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </article>
      </div>
    </section>
  );
}

export default FinancialCharts;
