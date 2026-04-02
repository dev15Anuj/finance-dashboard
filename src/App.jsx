import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import DashboardPage from "./components/pages/DashboardPage.jsx";
import InsightsPage from "./components/pages/InsightsPage.jsx";
import Modal from "./components/Modal.jsx";
import TransactionsPage from "./components/pages/TransactionsPage.jsx";
import { CATEGORY_COLORS } from "./data/constants.js";
import { INITIAL_TRANSACTIONS } from "./data/transactions.js";

const fmt = (value) => "₹" + Math.abs(value).toLocaleString("en-IN");
const fmtShort = (value) =>
  value >= 100000
    ? "₹" + (value / 100000).toFixed(1) + "L"
    : "₹" + (value / 1000).toFixed(0) + "K";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [showModal, setShowModal] = useState(false);
  const [editTxn, setEditTxn] = useState(null);
  const [dark, setDark] = useState(false);
  const [txns, setTxns] = useState(() => {
    try {
      const stored = localStorage.getItem("fin_txns");
      return stored ? JSON.parse(stored) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  useEffect(() => {
    localStorage.setItem("fin_txns", JSON.stringify(txns));
  }, [txns]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "dark" : "light",
    );
  }, [dark]);

  const totalIncome = useMemo(
    () =>
      txns
        .filter((txn) => txn.type === "income")
        .reduce((sum, txn) => sum + txn.amount, 0),
    [txns],
  );

  const totalExpense = useMemo(
    () =>
      txns
        .filter((txn) => txn.type === "expense")
        .reduce((sum, txn) => sum + txn.amount, 0),
    [txns],
  );

  const balance = totalIncome - totalExpense;

  const monthly = useMemo(() => {
    const months = {};
    txns.forEach((txn) => {
      const monthKey = txn.date.slice(0, 7);
      if (!months[monthKey]) months[monthKey] = { income: 0, expense: 0 };
      months[monthKey][txn.type] += txn.amount;
    });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, values]) => ({
        label: new Date(key + "-01").toLocaleString("en", { month: "short" }),
        income: values.income,
        expense: values.expense,
        balance: values.income - values.expense,
      }));
  }, [txns]);

  const categorySpend = useMemo(() => {
    const totals = {};
    txns
      .filter((txn) => txn.type === "expense")
      .forEach((txn) => {
        totals[txn.category] = (totals[txn.category] || 0) + txn.amount;
      });
    return Object.entries(totals)
      .sort(([, a], [, b]) => b - a)
      .map(([name, value]) => ({ name, value }));
  }, [txns]);

  const filtered = useMemo(() => {
    let list = [...txns];
    if (search) {
      const lower = search.toLowerCase();
      list = list.filter(
        (txn) =>
          txn.description.toLowerCase().includes(lower) ||
          txn.category.toLowerCase().includes(lower),
      );
    }
    if (filterType !== "all")
      list = list.filter((txn) => txn.type === filterType);
    if (filterCat !== "all")
      list = list.filter((txn) => txn.category === filterCat);

    return list.sort((a, b) => {
      if (sortBy === "date-desc") return b.date.localeCompare(a.date);
      if (sortBy === "date-asc") return a.date.localeCompare(b.date);
      if (sortBy === "amount-desc") return b.amount - a.amount;
      if (sortBy === "amount-asc") return a.amount - b.amount;
      return 0;
    });
  }, [txns, search, filterType, filterCat, sortBy]);

  const categories = useMemo(
    () => [...new Set(txns.map((txn) => txn.category))],
    [txns],
  );

  const addTransaction = (payload) => {
    const nextTxn = { ...payload, id: Date.now() };
    setTxns((current) => [nextTxn, ...current]);
    setShowModal(false);
  };

  const updateTransaction = (payload) => {
    setTxns((current) =>
      current.map((txn) =>
        txn.id === editTxn.id ? { ...txn, ...payload } : txn,
      ),
    );
    setEditTxn(null);
  };

  const deleteTransaction = (id) =>
    setTxns((current) => current.filter((txn) => txn.id !== id));

  const exportCSV = () => {
    const rows = [
      ["Date", "Description", "Category", "Type", "Amount"],
      ...txns.map((txn) => [
        txn.date,
        txn.description,
        txn.category,
        txn.type,
        txn.amount,
      ]),
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const anchor = document.createElement("a");
    anchor.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    anchor.download = "fintrack-transactions.csv";
    anchor.click();
  };

  const topCategory = categorySpend[0] || null;
  const lastTwo = monthly.slice(-2);
  const monthDiff =
    lastTwo.length === 2
      ? Number(
          ((lastTwo[1].expense - lastTwo[0].expense) /
            Math.max(lastTwo[0].expense, 1)) *
            100,
        ).toFixed(0)
      : null;

  return (
    <div className="app">
      <Sidebar
        page={page}
        role={role}
        dark={dark}
        onPageChange={setPage}
        onRoleChange={setRole}
        onDarkChange={setDark}
      />

      <main className="main">
        {page === "dashboard" && (
          <DashboardPage
            balance={balance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            monthly={monthly}
            categorySpend={categorySpend}
            fmt={fmt}
            fmtShort={fmtShort}
            role={role}
            onAdd={() => setShowModal(true)}
            onExport={exportCSV}
            topCategory={topCategory}
            monthDiff={monthDiff}
          />
        )}

        {page === "transactions" && (
          <TransactionsPage
            txns={txns}
            filtered={filtered}
            categories={categories}
            search={search}
            filterType={filterType}
            filterCat={filterCat}
            sortBy={sortBy}
            onSearch={setSearch}
            onFilterType={setFilterType}
            onFilterCat={setFilterCat}
            onSortBy={setSortBy}
            onAdd={() => setShowModal(true)}
            onEdit={setEditTxn}
            onDelete={deleteTransaction}
            onExport={exportCSV}
            role={role}
            fmt={fmt}
          />
        )}

        {page === "insights" && (
          <InsightsPage
            topCategory={topCategory}
            monthDiff={monthDiff}
            totalIncome={totalIncome}
            balance={balance}
            txns={txns}
            monthly={monthly}
            categorySpend={categorySpend}
            fmt={fmt}
            CATEGORY_COLORS={CATEGORY_COLORS}
          />
        )}
      </main>

      {(showModal || editTxn) && (
        <Modal
          initial={editTxn}
          onClose={() => {
            setShowModal(false);
            setEditTxn(null);
          }}
          onSave={editTxn ? updateTransaction : addTransaction}
        />
      )}
    </div>
  );
}
