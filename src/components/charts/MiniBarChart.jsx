export default function MiniBarChart({ data, color }) {
  const max = Math.max(...data.map((item) => item.value), 0);
  return (
    <div className="mini-bar-chart">
      {data.map((item, index) => (
        <div key={index} className="mini-bar-column">
          <div
            className="mini-bar"
            style={{
              background: color,
              height: max ? `${(item.value / max) * 32 + 4}px` : "4px",
              opacity: 0.7 + 0.3 * (index / data.length),
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
