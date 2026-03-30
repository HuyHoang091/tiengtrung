import { useState, useCallback } from 'react';
import { D } from '../../data/hskData';
import { norm, speak } from '../../utils/pinyin';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useLearning } from '../../context/LearningContext';
import LevelSelector from '../common/LevelSelector';
import ProgressBar from '../common/ProgressBar';
import Pagination from '../common/Pagination';
import SpeakButton from '../common/SpeakButton';
import './SpeakingPractice.css';

const PER = 10;

function Card({ hanzi, pinyin, meaning, result, isListening, onSpeak, rowKey }) {
  const spoken = result?.spoken || '';
  const correctMatch = spoken && (norm(spoken) === norm(pinyin) || norm(spoken) === norm(hanzi));

  return (
    <div className="sp-card glass-card">
      <div className="sp-question">
        <div className="rp-hanzi-row">
          <div className="rp-hanzi">{hanzi}</div>
          <SpeakButton text={hanzi} size={40} />
        </div>
        <div className="rp-pinyin">{pinyin}</div>
        <div className="sp-meaning">{meaning}</div>
      </div>
      <div className="sp-record">
        <button className={`sp-record-btn ${isListening ? 'listening' : ''}`} onClick={() => onSpeak(rowKey)}>
          {isListening ? '🎤 Đang nghe...' : '🎤 Bắt đầu đọc'}
        </button>
      </div>
      {spoken && (
        <div className={`rp-result ${correctMatch ? 'correct' : 'wrong'}`}>
          {correctMatch ? `✓ Đúng! Bạn: "${spoken}"` : `✗ Sai! Bạn: "${spoken}" | Đúng: "${pinyin}"`}
        </div>
      )}
    </div>
  );
}

export default function SpeakingPractice() {
  const { recordAnswer } = useLearning();
  const [lvl, setLvl] = useState('HSK 1');
  const [pg, setPg] = useState(0);
  const [results, setResults] = useState({});
  const { listening, startListening } = useSpeechRecognition();

  const data = D[lvl];
  const pages = Math.ceil(data.length / PER);
  const slice = data.slice(pg * PER, (pg + 1) * PER);
  const key = (i) => `${lvl}:${pg * PER + i}`;

  const handleSpeak = useCallback((k) => {
    startListening(k, (transcript) => {
      setResults((r) => ({ ...r, [k]: { spoken: transcript } }));
      const idx = parseInt(k.split(':')[1]);
      const [hanzi, pinyin, meaning] = data[idx % data.length];
      const ok = norm(transcript) === norm(pinyin) || norm(transcript) === norm(hanzi);
      recordAnswer(hanzi, pinyin, meaning, lvl, ok);
    });
  }, [startListening, data, lvl, recordAnswer]);

  const correct = Object.entries(results).filter(([k, v]) => {
    if (!k.startsWith(lvl + ':') || !v.spoken) return false;
    const idx = parseInt(k.split(':')[1]);
    const [h, p] = data[idx % data.length];
    return norm(v.spoken) === norm(p) || norm(v.spoken) === norm(h);
  }).length;
  const attempted = Object.entries(results).filter(([k, v]) => k.startsWith(lvl + ':') && v?.spoken).length;

  return (
    <div className="sp-page">
      <div className="page-header">
        <h1 className="page-title">🎤 Luyện Nói</h1>
        <p className="page-subtitle">Đọc to từ vựng và kiểm tra phát âm bằng microphone</p>
      </div>
      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={(l) => { setLvl(l); setPg(0); setResults({}); }} />
        <ProgressBar correct={correct} attempted={attempted} total={data.length} />
      </div>
      <div className="rp-cards">
        {slice.map(([hanzi, pinyin, meaning], i) => {
          const k = key(i);
          return (
            <Card key={k} hanzi={hanzi} pinyin={pinyin} meaning={meaning}
              result={results[k]} isListening={listening === k}
              onSpeak={handleSpeak} rowKey={k} />
          );
        })}
      </div>
      <Pagination page={pg} pages={pages} perPage={PER} total={data.length}
        onPrev={() => setPg(p => Math.max(0, p - 1))}
        onNext={() => setPg(p => Math.min(pages - 1, p + 1))} />
    </div>
  );
}
