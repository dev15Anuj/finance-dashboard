export default function LineChart({ monthly }) {
  const values = monthly.map((item) => item.balance);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = maxValue - minValue || 1;
  const width = 300;
  const height = 80;
  const padding = 10;

  const points = values.map((value, index) => {
    const x =
      padding +
      (index / Math.max(monthly.length - 1, 1)) * (width - padding * 2);
    const y =
      height - padding - ((value - minValue) / range) * (height - padding * 2);
    return [x, y];
  });

  const path = points
    .map((point, index) =>
      index === 0 ? `M${point[0]},${point[1]}` : `L${point[0]},${point[1]}`,
    )
    .join(" ");
  const areaPath = `${path} L${points[points.length - 1][0]},${height} L${points[0][0]},${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="line-chart">
      <defs>
        <linearGradient id="trend-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#378ADD" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#378ADD" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#trend-gradient)" />
      <path
        d={path}
        fill="none"
        stroke="#378ADD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map(([x, y], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r="3" fill="#378ADD" />
          <text
            x={x}
            y={height + 2}
            textAnchor="middle"
            className="chart-label"
          >
            {monthly[index].label}
          </text>
          <text x={x} y={y - 7} textAnchor="middle" className="chart-value">
            {monthly[index].balance >= 1000
              ? `₹${Math.round(monthly[index].balance / 1000)}K`
              : `₹${monthly[index].balance}`}
          </text>
        </g>
      ))}
    </svg>
  );
}
