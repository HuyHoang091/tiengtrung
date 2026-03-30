import { useState, useCallback } from 'react';
import { D } from '../../data/hskData';
import { speak, shuffle } from '../../utils/pinyin';
import { useLearning } from '../../context/LearningContext';
import { previewIntervals } from '../../engine/srs';
import LevelSelector from '../common/LevelSelector';
import SpeakButton from '../common/SpeakButton';
import './Flashcard.css';

export default function Flashcard() {
  const { recordAnswer, getWordProgress } = useLearning();
  const [lvl, setLvl] = useState('HSK 1');
  const [cards, setCards] = useState(() => shuffle([...D['HSK 1']]));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const handleLevel = (l) => { setLvl(l); setCards(shuffle([...D[l]])); setIdx(0); setFlipped(false); setScore({ c: 0, t: 0 }); };
  const handleShuffle = () => { setCards(shuffle([...D[lvl]])); setIdx(0); setFlipped(false); };

  const handleAnswer = (quality, difficulty) => {
    const [hanzi, pinyin, meaning] = cards[idx];
    const ok = quality >= 3;
    recordAnswer(hanzi, pinyin, meaning, lvl, ok, difficulty);
    setScore(s => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    setFlipped(false);
    setTimeout(() => setIdx(i => Math.min(cards.length - 1, i + 1)), 200);
  };

  const card = cards[idx];
  if (!card) return null;
  const [hanzi, pinyin, meaning] = card;
  const pct = cards.length ? Math.round(idx / cards.length * 100) : 0;
  const prog = getWordProgress(hanzi);
  const preview = previewIntervals(prog || {});

  return (
    <div className="fc-page">
      <div className="page-header">
        <h1 className="page-title">🃏 Flashcard SRS</h1>
        <p className="page-subtitle">Lật thẻ ôn tập · Đánh giá mức độ nhớ để lên lịch ôn · {idx + 1}/{cards.length}</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={handleLevel} />
        <div className="fc-stats">
          <span className="progress-correct">✓ {score.correct}/{score.total}</span>
          <button className="fc-shuffle-btn" onClick={handleShuffle}>🔀 Trộn</button>
        </div>
      </div>

      <div className="fc-progress-bar"><div className="fc-progress-fill" style={{ width: `${pct}%` }} /></div>

      <div className="fc-card-container" onClick={() => !flipped && setFlipped(true)}>
        <div className={`fc-card ${flipped ? 'flipped' : ''}`}>
          <div className="fc-front glass-card">
            <div className="fc-hanzi">{hanzi}</div>
            {prog && <div className="fc-srs-info">Interval: {prog.interval || 0}d · EF: {prog.easeFactor || 2.5}</div>}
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

      {flipped && (
        <div className="rv-buttons">
          <button className="rv-btn again" onClick={() => handleAnswer(0, 'again')}>
            <span className="rv-btn-label">😵 Quên</span><span className="rv-btn-interval">{preview.again}d</span>
          </button>
          <button className="rv-btn hard" onClick={() => handleAnswer(2, 'hard')}>
            <span className="rv-btn-label">😕 Khó</span><span className="rv-btn-interval">{preview.hard}d</span>
          </button>
          <button className="rv-btn good" onClick={() => handleAnswer(4, 'normal')}>
            <span className="rv-btn-label">😊 Nhớ</span><span className="rv-btn-interval">{preview.good}d</span>
          </button>
          <button className="rv-btn easy" onClick={() => handleAnswer(5, 'easy')}>
            <span className="rv-btn-label">🤩 Dễ</span><span className="rv-btn-interval">{preview.easy}d</span>
          </button>
        </div>
      )}
    </div>
  );
}
