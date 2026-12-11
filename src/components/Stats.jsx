const stats = [
  ["2027", "B.Tech CSE graduation"],
  ["350+", "LeetCode problems"],
  ["05", "Featured projects"],
  ["2026", "Web Developer internship"],
];

export default function Stats() {
  return (
    <div className="stats">
      <div className="container stats-grid">
        {stats.map(([value, label]) => (
          <div className="stat reveal" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
