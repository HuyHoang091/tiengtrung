import { useState, useCallback } from 'react';
import { D } from '../../data/hskData';
import { speak, shuffle } from '../../utils/pinyin';
import { useLearning } from '../../context/LearningContext';
import LevelSelector from '../common/LevelSelector';
import './Listening.css';

const ALL = Object.values(D).flat();

export default function Listening() {
  const { recordAnswer } = useLearning();
  const [lvl, setLvl] = useState('HSK 1');
  const [words, setWords] = useState(() => shuffle([...D['HSK 1']]));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [options, setOptionsState] = useState([]);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [speed, setSpeed] = useState(0.82);

  const genOptions = useCallback((meaning) => {
    const wrong = shuffle(ALL.filter(w => w[2] !== meaning)).slice(0, 3).map(w => w[2]);
    return shuffle([meaning, ...wrong]);
  }, []);

  const card = words[idx];
  if (!card) return null;
  const [hanzi, pinyin, meaning] = card;

  if (options.length === 0) {
    const o = genOptions(meaning);
    setOptionsState(o);
  }

  const play = () => speak(hanzi, speed);

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const ok = options[i] === meaning;
    setScore(s => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    recordAnswer(hanzi, pinyin, meaning, lvl, ok);
  };

  const next = () => {
    setSelected(null);
    setOptionsState([]);
    if (idx + 1 < words.length) setIdx(i => i + 1);
  };

  const handleLevel = (l) => {
    setLvl(l); setWords(shuffle([...D[l]])); setIdx(0);
    setSelected(null); setOptionsState([]); setScore({ correct: 0, total: 0 });
  };

  const pct = score.total ? Math.round(score.correct / score.total * 100) : 0;

  return (
    <div className="ls-page">
      <div className="page-header">
        <h1 className="page-title">🎧 Luyện Nghe</h1>
        <p className="page-subtitle">Nghe phát âm và chọn nghĩa đúng · {idx + 1}/{words.length}</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={handleLevel} />
        <div className="ls-stats">
          <span className="progress-correct">✓ {score.correct}/{score.total} ({pct}%)</span>
        </div>
      </div>

      <div className="ls-card glass-card">
        <div className="ls-play-area">
          <button className="ls-play-btn" onClick={play}>🔊</button>
          <p className="ls-play-hint">Click để nghe</p>
          <div className="ls-speed">
            {[0.5, 0.82, 1.2].map(s => (
              <button key={s} className={`ls-speed-btn ${speed === s ? 'active' : ''}`} onClick={() => setSpeed(s)}>
                {s === 0.5 ? 'Chậm' : s === 0.82 ? 'Thường' : 'Nhanh'}
              </button>
            ))}
          </div>
        </div>

        {selected !== null && (
          <div className="ls-reveal">
            <span className="ls-reveal-hanzi">{hanzi}</span>
            <span className="ls-reveal-pinyin">{pinyin}</span>
          </div>
        )}

        <div className="ls-options">
          {options.map((opt, i) => {
            let cls = 'ls-option';
            if (selected !== null) {
              if (opt === meaning) cls += ' correct';
              else if (i === selected) cls += ' wrong';
              else cls += ' dimmed';
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={selected !== null}>
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <button className="ls-next-btn" onClick={next}>Câu tiếp →</button>
        )}
      </div>
    </div>
  );
}
