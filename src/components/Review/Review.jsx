import { useState, useEffect } from 'react';
import { useLearning } from '../../context/LearningContext';
import { previewIntervals } from '../../engine/srs';
import { speak } from '../../utils/pinyin';
import SpeakButton from '../common/SpeakButton';
import './Review.css';

export default function Review() {
  const { getWordsForReview, recordAnswer, dueCount } = useLearning();
  const [cards, setCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(true);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const due = getWordsForReview();
    setCards(due);
    setDone(due.length === 0);
    setLoaded(true);
  }, []);

  const handleAnswer = (quality, difficulty) => {
    const c = cards[idx];
    const ok = quality >= 3;
    recordAnswer(c.hanzi, c.pinyin, c.meaning, c.level, ok, difficulty);
    setStats(s => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    if (idx + 1 >= cards.length) { setDone(true); return; }
    setFlipped(false);
    setTimeout(() => setIdx(i => i + 1), 200);
  };

  if (done && stats.total === 0) {
    return (
      <div className="rv-page">
        <div className="page-header"><h1 className="page-title">📝 Ôn Tập SRS</h1></div>
        <div className="rv-empty glass-card">
          <div className="rv-empty-icon">🎉</div>
          <h2>Không có từ nào cần ôn!</h2>
          <p>Hãy quay lại sau hoặc học thêm từ mới.</p>
        </div>
      </div>
    );
  }

  if (done) {
    const pct = stats.total ? Math.round(stats.correct / stats.total * 100) : 0;
    return (
      <div className="rv-page">
        <div className="page-header"><h1 className="page-title">📝 Ôn Tập SRS</h1></div>
        <div className="rv-complete glass-card">
          <div className="rv-complete-icon">🏆</div>
          <h2>Hoàn thành ôn tập!</h2>
          <p className="rv-complete-stat">{stats.correct}/{stats.total} đúng ({pct}%)</p>
        </div>
      </div>
    );
  }

  const card = cards[idx];
  if (!loaded) return <div className="rv-page"><div className="page-header"><h1 className="page-title">📝 Ôn Tập SRS</h1></div><p style={{textAlign:'center',color:'var(--text-muted)'}}>Đang tải...</p></div>;
  if (!card) return null;
  const pct = Math.round(idx / cards.length * 100);
  const preview = previewIntervals(card);

  return (
    <div className="rv-page">
      <div className="page-header">
        <h1 className="page-title">📝 Ôn Tập Hôm Nay</h1>
        <p className="page-subtitle">{cards.length} từ cần ôn · Đang ôn: {idx + 1}/{cards.length}</p>
      </div>

      <div className="rv-progress-bar"><div className="rv-progress-fill" style={{ width: `${pct}%` }} /></div>

      <div className="rv-card-area" onClick={() => !flipped && setFlipped(true)}>
        <div className={`rv-card ${flipped ? 'flipped' : ''}`}>
          <div className="rv-front glass-card">
            <div className="rv-hanzi">{card.hanzi}</div>
            <div className="rv-hint">Click để xem đáp án</div>
          </div>
          <div className="rv-back glass-card">
            <div className="rv-hanzi-sm">{card.hanzi}</div>
            <div className="rv-pinyin">{card.pinyin}</div>
            <div className="rv-meaning">{card.meaning}</div>
            <SpeakButton text={card.hanzi} size={44} />
          </div>
        </div>
      </div>

      {flipped && (
        <div className="rv-buttons">
          <button className="rv-btn again" onClick={() => handleAnswer(0, 'again')}>
            <span className="rv-btn-label">😵 Quên</span>
            <span className="rv-btn-interval">{preview.again}d</span>
          </button>
          <button className="rv-btn hard" onClick={() => handleAnswer(2, 'hard')}>
            <span className="rv-btn-label">😕 Khó</span>
            <span className="rv-btn-interval">{preview.hard}d</span>
          </button>
          <button className="rv-btn good" onClick={() => handleAnswer(4, 'normal')}>
            <span className="rv-btn-label">😊 Nhớ</span>
            <span className="rv-btn-interval">{preview.good}d</span>
          </button>
          <button className="rv-btn easy" onClick={() => handleAnswer(5, 'easy')}>
            <span className="rv-btn-label">🤩 Dễ</span>
            <span className="rv-btn-interval">{preview.easy}d</span>
          </button>
        </div>
      )}
    </div>
  );
}
