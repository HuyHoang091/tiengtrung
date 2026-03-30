import { useState, useCallback } from 'react';
import { D } from '../../data/hskData';
import { speak, shuffle } from '../../utils/pinyin';
import LevelSelector from '../common/LevelSelector';
import SpeakButton from '../common/SpeakButton';
import './Flashcard.css';

export default function Flashcard() {
  const [lvl, setLvl] = useState('HSK 1');
  const [cards, setCards] = useState(() => shuffle([...D['HSK 1']]));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const handleLevelChange = (l) => {
    setLvl(l);
    setCards(shuffle([...D[l]]));
    setIdx(0);
    setFlipped(false);
    setKnown(0);
  };

  const handleShuffle = () => {
    setCards(shuffle([...D[lvl]]));
    setIdx(0);
    setFlipped(false);
    setKnown(0);
  };

  const next = (isKnown) => {
    if (isKnown) setKnown((k) => k + 1);
    setFlipped(false);
    setTimeout(() => setIdx((i) => Math.min(cards.length - 1, i + 1)), 200);
  };

  const prev = () => {
    setFlipped(false);
    setTimeout(() => setIdx((i) => Math.max(0, i - 1)), 200);
  };

  const card = cards[idx];
  if (!card) return null;
  const [hanzi, pinyin, meaning] = card;
  const pct = cards.length ? Math.round((idx / cards.length) * 100) : 0;

  return (
    <div className="fc-page">
      <div className="page-header">
        <h1 className="page-title">🃏 Flashcard</h1>
        <p className="page-subtitle">Lật thẻ để ôn tập từ vựng · Click vào thẻ để lật</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={handleLevelChange} />
        <div className="fc-stats">
          <span className="progress-correct">{known} thuộc</span>
          <span className="progress-count">{idx + 1}/{cards.length}</span>
          <button className="fc-shuffle-btn" onClick={handleShuffle}>🔀 Trộn</button>
        </div>
      </div>

      <div className="fc-progress-bar">
        <div className="fc-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="fc-card-container" onClick={() => setFlipped(!flipped)}>
        <div className={`fc-card ${flipped ? 'flipped' : ''}`}>
          <div className="fc-front glass-card">
            <div className="fc-hanzi">{hanzi}</div>
            <div className="fc-hint">Click để xem đáp án</div>
          </div>
          <div className="fc-back glass-card">
            <div className="fc-hanzi-small">{hanzi}</div>
            <div className="fc-pinyin">{pinyin}</div>
            <div className="fc-meaning">{meaning}</div>
            <SpeakButton text={hanzi} size={44} />
          </div>
        </div>
      </div>

      <div className="fc-actions">
        <button className="fc-btn prev" onClick={prev} disabled={idx === 0}>← Trước</button>
        <button className="fc-btn skip" onClick={() => next(false)}>Bỏ qua</button>
        <button className="fc-btn know" onClick={() => next(true)}>Thuộc rồi ✓</button>
      </div>
    </div>
  );
}
