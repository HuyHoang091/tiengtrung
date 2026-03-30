import { useState, useEffect, useRef } from 'react';
import { D } from '../../data/hskData';
import { shuffle } from '../../utils/pinyin';
import LevelSelector from '../common/LevelSelector';
import './MatchingGame.css';

function generatePairs(level) {
  const words = shuffle([...D[level]]).slice(0, 6);
  const cards = [];
  words.forEach((w, i) => {
    cards.push({ id: `h${i}`, pairId: i, type: 'hanzi', text: w[0].split(/[|（]/)[0].trim(), matched: false });
    cards.push({ id: `m${i}`, pairId: i, type: 'meaning', text: w[2], matched: false });
  });
  return shuffle(cards);
}

export default function MatchingGame() {
  const [lvl, setLvl] = useState('HSK 1');
  const [cards, setCards] = useState(() => generatePairs('HSK 1'));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [complete, setComplete] = useState(false);
  const timerRef = useRef(null);
  const lockRef = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!complete) setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [startTime, complete]);

  const reset = (level) => {
    setCards(generatePairs(level || lvl));
    setFlipped([]); setMatched(new Set()); setMoves(0);
    setStartTime(Date.now()); setElapsed(0); setComplete(false);
    lockRef.current = false;
  };

  const handleClick = (card) => {
    if (lockRef.current || card.matched || flipped.includes(card.id)) return;
    const newFlipped = [...flipped, card.id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      lockRef.current = true;
      setMoves(m => m + 1);
      const [first, second] = newFlipped.map(id => cards.find(c => c.id === id));

      if (first.pairId === second.pairId && first.type !== second.type) {
        const newMatched = new Set([...matched, first.id, second.id]);
        setMatched(newMatched);
        setCards(prev => prev.map(c => newMatched.has(c.id) ? { ...c, matched: true } : c));
        setFlipped([]);
        lockRef.current = false;
        if (newMatched.size === cards.length) setComplete(true);
      } else {
        setTimeout(() => { setFlipped([]); lockRef.current = false; }, 800);
      }
    }
  };

  const handleLevel = (l) => { setLvl(l); reset(l); };
  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="mg-page">
      <div className="page-header">
        <h1 className="page-title">🧩 Ghép Đôi</h1>
        <p className="page-subtitle">Ghép chữ Hán với nghĩa tiếng Việt</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={handleLevel} />
        <div className="mg-stats">
          <span>⏱ {formatTime(elapsed)}</span>
          <span>🔄 {moves} lượt</span>
          <button className="mg-reset" onClick={() => reset()}>🔀 Chơi lại</button>
        </div>
      </div>

      {complete ? (
        <div className="mg-complete glass-card">
          <div className="mg-complete-icon">🎉</div>
          <h2>Hoàn thành!</h2>
          <p>{moves} lượt · {formatTime(elapsed)}</p>
          <button className="wr-btn primary" onClick={() => reset()}>Chơi lại</button>
        </div>
      ) : (
        <div className="mg-grid">
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id) || card.matched;
            return (
              <div key={card.id} className={`mg-card ${isFlipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`} onClick={() => handleClick(card)}>
                <div className="mg-card-inner">
                  <div className="mg-card-front glass-card">?</div>
                  <div className={`mg-card-back glass-card ${card.type}`}>
                    <span>{card.text}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
