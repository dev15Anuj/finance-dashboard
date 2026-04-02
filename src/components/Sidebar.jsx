const navItems = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "transactions", icon: "≡", label: "Transactions" },
  { id: "insights", icon: "◎", label: "Insights" },
];

export default function Sidebar({
  page,
  role,
  dark,
  onPageChange,
  onRoleChange,
  onDarkChange,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>💰 FinTrack</h1>
        <span>Personal Finance</span>
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => onPageChange(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div>
          <div className="role-label">Role</div>
          <select
            className="role-select"
            value={role}
            onChange={(event) => onRoleChange(event.target.value)}
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">⚙ Admin</option>
          </select>
        </div>

        <div className="dark-toggle">
          <span>{dark ? "🌙" : "☀"}</span>
          <label className="toggle">
            <input
              type="checkbox"
              checked={dark}
              onChange={(event) => onDarkChange(event.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>
    </aside>
  );
}
