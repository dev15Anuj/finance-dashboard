import DonutChart from "../charts/DonutChart.jsx";
import LineChart from "../charts/LineChart.jsx";
import MiniBarChart from "../charts/MiniBarChart.jsx";

export default function DashboardPage({
  balance,
  totalIncome,
  totalExpense,
  monthly,
  categorySpend,
  fmt,
  fmtShort,
  role,
  onAdd,
  onExport,
  topCategory,
  monthDiff,
}) {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-subtitle">Jan – Mar 2024</div>
        </div>
        <div className="page-actions">
          {role === "admin" && (
            <button type="button" className="btn-primary" onClick={onAdd}>
              + Add Transaction
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={onExport}>
            ↓ Export
          </button>
        </div>
      </div>

      <div className="cards-grid">
        <div className="card">
          <div className="card-label">Total Balance</div>
          <div className="card-value balance-value">{fmt(balance)}</div>
          <div className="card-sub">
            {balance >= 0 ? "Surplus this period" : "Deficit this period"}
          </div>
          <MiniBarChart
            data={monthly.map((item) => ({
              label: item.label,
              value: item.balance,
            }))}
            color="#378ADD"
          />
        </div>

        <div className="card">
          <div className="card-label">Total Income</div>
          <div className="card-value income-value">{fmt(totalIncome)}</div>
          <div className="card-sub">{monthly.length} months recorded</div>
          <MiniBarChart
            data={monthly.map((item) => ({
              label: item.label,
              value: item.income,
            }))}
            color="#1D9E75"
          />
        </div>

        <div className="card">
          <div className="card-label">Total Expenses</div>
          <div className="card-value expense-value">{fmt(totalExpense)}</div>
          <div className="card-sub">
            {categorySpend.length} expense categories
          </div>
          <MiniBarChart
            data={monthly.map((item) => ({
              label: item.label,
              value: item.expense,
            }))}
            color="#D85A30"
          />
        </div>

        <div className="card">
          <div className="card-label">Saving Rate</div>
          <div className="card-value saving-rate">
            {totalIncome ? Math.round((balance / totalIncome) * 100) : 0}%
          </div>
          <div className="card-sub">of income saved</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">Balance Trend</div>
          <LineChart monthly={monthly} />
          <div className="legend">
            {monthly.map((item) => (
              <span key={item.label} className="legend-item">
                <span
                  className="legend-dot"
                  style={{ background: "#378ADD" }}
                />
                {item.label}: {fmtShort(item.balance)}
              </span>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title">Spending Breakdown</div>
          <div className="breakdown-row">
            <DonutChart data={categorySpend} />
            <div className="breakdown-list">
              {categorySpend.slice(0, 5).map((item, index) => (
                <div key={item.name} className="breakdown-item">
                  <div className="breakdown-label">
                    <span
                      className="legend-dot"
                      style={{
                        background: [
                          "#378ADD",
                          "#1D9E75",
                          "#D85A30",
                          "#7F77DD",
                          "#BA7517",
                        ][index],
                      }}
                    />
                    {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                  </div>
                  <div className="breakdown-right">
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${(item.value / categorySpend[0].value) * 100}%`,
                          background: [
                            "#378ADD",
                            "#1D9E75",
                            "#D85A30",
                            "#7F77DD",
                            "#BA7517",
                          ][index],
                        }}
                      />
                    </div>
                    <span className="breakdown-value">{fmt(item.value)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="chart-card full-width-card">
        <div className="chart-title">Monthly Income vs Expense</div>
        <div className="income-expense-grid">
          {monthly.map((item) => {
            const maxValue = Math.max(
              ...monthly.map((row) => Math.max(row.income, row.expense)),
            );
            return (
              <div key={item.label} className="month-column">
                <div className="month-bars">
                  <div
                    className="income-bar"
                    style={{ height: `${(item.income / maxValue) * 86}px` }}
                  />
                  <div
                    className="expense-bar"
                    style={{ height: `${(item.expense / maxValue) * 86}px` }}
                  />
                </div>
                <span className="month-label">{item.label}</span>
              </div>
            );
          })}
        </div>
        <div className="legend">
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#1D9E75" }} />
            Income
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ background: "#D85A30" }} />
            Expense
          </span>
        </div>
      </div>
    </>
  );
}
