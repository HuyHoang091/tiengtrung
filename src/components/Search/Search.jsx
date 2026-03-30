import { useState, useMemo } from 'react';
import { D } from '../../data/hskData';
import { norm, speak } from '../../utils/pinyin';
import { useLearning } from '../../context/LearningContext';
import SpeakButton from '../common/SpeakButton';
import './Search.css';

const ALL = Object.entries(D).flatMap(([level, words]) => words.map(w => ({ hanzi: w[0], pinyin: w[1], meaning: w[2], level })));

export default function Search() {
  const { getWordProgress } = useLearning();
  const [query, setQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const levels = Object.keys(D);

  const results = useMemo(() => {
    if (!query.trim() && filterLevel === 'all') return ALL.slice(0, 50);
    const q = query.trim().toLowerCase();
    return ALL.filter(w => {
      if (filterLevel !== 'all' && w.level !== filterLevel) return false;
      if (!q) return true;
      return w.hanzi.includes(q) || norm(w.pinyin).includes(norm(q)) || w.meaning.toLowerCase().includes(q);
    }).slice(0, 100);
  }, [query, filterLevel]);

  return (
    <div className="sr-page">
      <div className="page-header">
        <h1 className="page-title">🔍 Tra Từ Vựng</h1>
        <p className="page-subtitle">Tìm theo chữ Hán, Pinyin, hoặc nghĩa tiếng Việt</p>
      </div>

      <div className="sr-controls glass-card">
        <input className="sr-input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nhập từ cần tìm..." autoFocus />
        <div className="sr-filters">
          <button className={`sr-filter ${filterLevel === 'all' ? 'active' : ''}`} onClick={() => setFilterLevel('all')}>Tất cả</button>
          {levels.map(l => (
            <button key={l} className={`sr-filter ${filterLevel === l ? 'active' : ''}`} onClick={() => setFilterLevel(l)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="sr-count">{results.length} kết quả</div>

      <div className="sr-results">
        {results.map((w, i) => {
          const prog = getWordProgress(w.hanzi);
          return (
            <div key={`${w.hanzi}-${i}`} className="sr-item glass-card">
              <SpeakButton text={w.hanzi} size={32} />
              <div className="sr-hanzi">{w.hanzi}</div>
              <div className="sr-pinyin">{w.pinyin}</div>
              <div className="sr-meaning">{w.meaning}</div>
              <div className="sr-level">{w.level}</div>
              {prog && (
                <div className="sr-srs" title={`Ôn tiếp: ${prog.nextReview || 'N/A'}`}>
                  <span className="sr-srs-dot" style={{ background: prog.interval > 21 ? 'var(--success)' : prog.interval > 6 ? 'var(--warning)' : 'var(--danger)' }} />
                  {prog.interval}d
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
