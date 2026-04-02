export default function InsightsPage({
  topCategory,
  monthDiff,
  totalIncome,
  balance,
  txns,
  monthly,
  categorySpend,
  fmt,
  CATEGORY_COLORS,
}) {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Insights</div>
        </div>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon">🔥</div>
          <div className="insight-title">Top Spending</div>
          <div className="insight-value expense-value">
            {topCategory
              ? topCategory.name.charAt(0).toUpperCase() +
                topCategory.name.slice(1)
              : "—"}
          </div>
          <div className="insight-desc">
            {topCategory
              ? `${fmt(topCategory.value)} spent total`
              : "No expense data yet"}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">{monthDiff > 0 ? "📈" : "📉"}</div>
          <div className="insight-title">Month vs Month</div>
          <div
            className={
              "insight-value " +
              (monthDiff > 0 ? "expense-value" : "income-value")
            }
          >
            {monthDiff !== null
              ? `${monthDiff > 0 ? "+" : ""}${monthDiff}%`
              : "—"}
          </div>
          <div className="insight-desc">Expense change vs previous month</div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">💚</div>
          <div className="insight-title">Saving Rate</div>
          <div className="insight-value saving-rate">
            {totalIncome ? Math.round((balance / totalIncome) * 100) : 0}%
          </div>
          <div className="insight-desc">{fmt(balance)} saved overall</div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📊</div>
          <div className="insight-title">Avg Monthly Expense</div>
          <div className="insight-value">
            {monthly.length
              ? fmt(
                  Math.round(
                    monthly.reduce((sum, month) => sum + month.expense, 0) /
                      monthly.length,
                  ),
                )
              : "—"}
          </div>
          <div className="insight-desc">Across {monthly.length} months</div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">⚡</div>
          <div className="insight-title">Largest Transaction</div>
          <div className="insight-value">
            {txns.length
              ? fmt(Math.max(...txns.map((txn) => txn.amount)))
              : "—"}
          </div>
          <div className="insight-desc">
            {txns.length
              ? txns.reduce(
                  (largest, txn) =>
                    txn.amount > largest.amount ? txn : largest,
                  txns[0],
                ).description
              : ""}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">🧾</div>
          <div className="insight-title">Total Transactions</div>
          <div className="insight-value">{txns.length}</div>
          <div className="insight-desc">
            {txns.filter((txn) => txn.type === "income").length} income ·{" "}
            {txns.filter((txn) => txn.type === "expense").length} expenses
          </div>
        </div>
      </div>

      <div className="chart-card full-width-card">
        <div className="chart-title">Category-wise Spending</div>
        {categorySpend.map((item, index) => (
          <div key={item.name} className="category-row">
            <div className="category-name">
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${(item.value / categorySpend[0].value) * 100}%`,
                  background: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
                }}
              />
            </div>
            <div className="category-value">{fmt(item.value)}</div>
            <div className="category-percent">
              {Math.round(
                (item.value /
                  Math.max(
                    categorySpend.reduce((sum, entry) => sum + entry.value, 0),
                    1,
                  )) *
                  100,
              )}
              %
            </div>
          </div>
        ))}
      </div>

      <div className="chart-card full-width-card">
        <div className="chart-title">Monthly Breakdown</div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Income</th>
                <th>Expense</th>
                <th>Balance</th>
                <th>Saved</th>
              </tr>
            </thead>
            <tbody>
              {monthly.map((item) => (
                <tr key={item.label}>
                  <td>{item.label} 2024</td>
                  <td className="amount income-value">{fmt(item.income)}</td>
                  <td className="amount expense-value">{fmt(item.expense)}</td>
                  <td className="amount">{fmt(item.balance)}</td>
                  <td className="amount">
                    {item.income
                      ? Math.round((item.balance / item.income) * 100)
                      : 0}
                    %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
