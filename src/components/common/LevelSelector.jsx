import { D } from '../../data/hskData';
import './LevelSelector.css';

export default function LevelSelector({ level, onChange }) {
  return (
    <div className="level-selector">
      {Object.keys(D).map((l) => (
        <button
          key={l}
          className={`level-btn ${l === level ? 'active' : ''}`}
          onClick={() => onChange(l)}
        >
          {l} <span className="level-count">({D[l].length})</span>
        </button>
      ))}
    </div>
  );
}
