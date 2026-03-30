import './ProgressBar.css';

export default function ProgressBar({ correct, attempted, total }) {
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="progress-bar-wrap">
      <span className="progress-correct">{correct} đúng</span>
      <span className="progress-count">{attempted}/{total}</span>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-pct">{pct}%</span>
    </div>
  );
}
