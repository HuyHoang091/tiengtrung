import { useState, useRef, useEffect, useCallback } from 'react';
import HanziWriter from 'hanzi-writer';
import { D } from '../../data/hskData';
import { useLearning } from '../../context/LearningContext';
import { shuffle } from '../../utils/pinyin';
import LevelSelector from '../common/LevelSelector';
import SpeakButton from '../common/SpeakButton';
import './Writing.css';

const cleanHanzi = (h) => h.split(/[|（）]/)[0].trim();

export default function Writing() {
  const { recordAnswer } = useLearning();
  const [lvl, setLvl] = useState('HSK 1');
  const [words, setWords] = useState(() => shuffle([...D['HSK 1']]).slice(0, 30));
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [mode, setMode] = useState('animate'); // animate | ready | quiz | done
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [mistakes, setMistakes] = useState(0);
  const containerRef = useRef(null);
  const writerRef = useRef(null);

  const card = words[idx];
  const hanzi = card ? cleanHanzi(card[0]) : '';
  const chars = hanzi.split('');
  const currentChar = chars[charIdx];

  const initWriter = useCallback(() => {
    if (!currentChar || !containerRef.current) return;
    containerRef.current.innerHTML = '';
    try {
      writerRef.current = HanziWriter.create(containerRef.current, currentChar, {
        width: 220, height: 220, padding: 12,
        showOutline: true, showCharacter: false,
        strokeAnimationSpeed: 1.5, delayBetweenStrokes: 300,
        charDataLoader: (char) => fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${char}.json`).then(r => r.json()),
      });
    } catch (e) { console.warn('HanziWriter error:', e); }
  }, [currentChar]);

  useEffect(() => { initWriter(); }, [initWriter]);

  const handleAnimate = () => {
    if (writerRef.current) {
      writerRef.current.animateCharacter({ onComplete: () => setMode('ready') });
    }
  };

  const handleQuiz = () => {
    if (!writerRef.current) return;
    setMistakes(0);
    // Reset canvas: ẩn chữ đã animate xong, chỉ hiện outline mờ
    writerRef.current.hideCharacter();
    writerRef.current.showOutline();
    setMode('quiz');
    writerRef.current.quiz({
      onMistake: () => setMistakes(m => m + 1),
      onComplete: () => {
        const ok = mistakes < 3;
        setScore(s => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
        if (charIdx + 1 < chars.length) {
          setCharIdx(c => c + 1);
          setMode('animate');
        } else {
          recordAnswer(hanzi, card[1], card[2], lvl, ok);
          setMode('done');
        }
      },
    });
  };

  const next = () => {
    if (idx + 1 >= words.length) return;
    setIdx(i => i + 1);
    setCharIdx(0);
    setMode('animate');
    setMistakes(0);
  };

  const handleLevelChange = (l) => {
    setLvl(l);
    setWords(shuffle([...D[l]]).slice(0, 30));
    setIdx(0); setCharIdx(0); setMode('animate');
    setScore({ correct: 0, total: 0 });
  };

  if (!card) return null;

  return (
    <div className="wr-page">
      <div className="page-header">
        <h1 className="page-title">✍️ Luyện Viết Chữ Hán</h1>
        <p className="page-subtitle">Xem nét viết mẫu rồi tự viết theo · {idx + 1}/{words.length}</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={handleLevelChange} />
        <div className="wr-score">✓ {score.correct}/{score.total}</div>
      </div>

      <div className="wr-card glass-card">
        <div className="wr-info">
          <div className="wr-target">{hanzi}</div>
          <div className="wr-pinyin">{card[1]}</div>
          <div className="wr-meaning">{card[2]}</div>
          <SpeakButton text={hanzi} size={36} />
        </div>

        <div className="wr-writer-area">
          <div className="wr-char-label">
            Chữ {charIdx + 1}/{chars.length}: <strong>{currentChar}</strong>
          </div>
          <div ref={containerRef} className="wr-canvas" />
          <div className="wr-actions">
            {mode === 'animate' && <button className="wr-btn primary" onClick={handleAnimate}>▶ Xem nét viết</button>}
            {mode === 'animate' && <button className="wr-btn" onClick={handleQuiz}>✏️ Viết luôn (bỏ qua)</button>}
            {mode === 'ready' && <button className="wr-btn primary" onClick={handleQuiz}>✏️ Bắt đầu viết</button>}
            {mode === 'quiz' && <p className="wr-status">Hãy viết theo nét... (sai: {mistakes})</p>}
            {mode === 'done' && (
              <>
                <p className="wr-done-msg">{mistakes < 3 ? '✓ Tốt lắm!' : '✗ Cần luyện thêm'}</p>
                <button className="wr-btn primary" onClick={next}>Từ tiếp theo →</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
