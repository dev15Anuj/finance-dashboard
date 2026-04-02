export default function DonutChart({ data, size = 140 }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const radius = 50;
  const center = 70;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const segments = data.map((item, index) => {
    const percent = total ? item.value / total : 0;
    const dash = percent * circumference;
    const offset = circumference - cumulative * circumference;
    cumulative += percent;
    return {
      ...item,
      dash,
      offset,
      color: [
        "#378ADD",
        "#1D9E75",
        "#D85A30",
        "#7F77DD",
        "#BA7517",
        "#D4537E",
        "#888780",
        "#E24B4A",
      ][index % 8],
    };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className="donut-chart"
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="var(--color-border-tertiary)"
        strokeWidth={strokeWidth}
      />
      {segments.map((segment, index) => (
        <circle
          key={index}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={segment.color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${segment.dash} ${circumference - segment.dash}`}
          strokeDashoffset={segment.offset}
          strokeLinecap="butt"
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: `${center}px ${center}px`,
          }}
        />
      ))}
      <text
        x={center}
        y={center - 6}
        textAnchor="middle"
        className="donut-count"
      >
        {data.length}
      </text>
      <text
        x={center}
        y={center + 10}
        textAnchor="middle"
        className="donut-label"
      >
        categories
      </text>
    </svg>
  );
}
