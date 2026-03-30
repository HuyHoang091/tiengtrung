import { useState, useCallback, useRef } from 'react';
import { D } from '../../data/hskData';
import { norm, speak } from '../../utils/pinyin';
import LevelSelector from '../common/LevelSelector';
import ProgressBar from '../common/ProgressBar';
import Pagination from '../common/Pagination';
import SpeakButton from '../common/SpeakButton';
import './PinyinPractice.css';

const ALL = Object.values(D).flat();
const PER = 20;

function Row({ hanzi, pinyin, meaning, rowKey, val, onChange, onCheck, isFocused, onFocus, onBlur }) {
  const sugs = isFocused && val.text.trim()
    ? ALL.filter(([, p]) => norm(p).startsWith(norm(val.text))).slice(0, 7)
    : [];

  return (
    <div className={`pp-row ${val.checked ? (val.correct ? 'correct' : 'wrong') : ''}`}>
      <SpeakButton text={hanzi} size={32} />

      <div className="pp-meaning">
        <div className="pp-meaning-text">{meaning}</div>
        {val.checked && !val.correct && (
          <div className="pp-answer">Đáp án: <strong>{pinyin}</strong> — {hanzi}</div>
        )}
        {val.checked && val.correct && (
          <div className="pp-hanzi-result">{hanzi}</div>
        )}
      </div>

      <div className="pp-input-wrap">
        <div className="pp-input-row">
          <input
            value={val.checked && val.correct ? pinyin : val.text}
            onChange={(e) => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyDown={(e) => e.key === 'Enter' && onCheck(val.text)}
            placeholder="Nhập pinyin..."
            className="pp-input"
            disabled={val.checked && val.correct}
          />
          {!val.checked && (
            <button className="pp-check-btn" onClick={() => onCheck(val.text)}>Kiểm tra</button>
          )}
          {val.checked && !val.correct && (
            <button className="pp-retry-btn" onClick={() => onChange('')}>Thử lại</button>
          )}
        </div>

        {sugs.length > 0 && (
          <div className="pp-suggestions">
            {sugs.map(([sh, sp, sm]) => (
              <div
                key={sh + sp}
                className="pp-sug-item"
                onMouseDown={() => { onChange(sp); setTimeout(() => onCheck(sp), 0); }}
              >
                <span className="pp-sug-hanzi">{sh}</span>
                <span className="pp-sug-pinyin">{sp}</span>
                <span className="pp-sug-meaning">{sm}</span>
                {sh === hanzi && <span className="pp-sug-match">từ này</span>}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pp-result-icon">
        {val.checked && (val.correct ? '✓' : '✗')}
      </div>
    </div>
  );
}

export default function PinyinPractice() {
  const [lvl, setLvl] = useState('HSK 1');
  const [pg, setPg] = useState(0);
  const [vals, setVals] = useState({});
  const [focusKey, setFocusKey] = useState(null);
  const blurTimers = useRef({});

  const data = D[lvl];
  const pages = Math.ceil(data.length / PER);
  const slice = data.slice(pg * PER, (pg + 1) * PER);
  const key = (i) => `${lvl}:${pg * PER + i}`;
  const getVal = (k) => vals[k] || { text: '', checked: false, correct: false };

  const correct = Object.entries(vals).filter(([k, v]) => k.startsWith(lvl + ':') && v.checked && v.correct).length;
  const attempted = Object.entries(vals).filter(([k, v]) => k.startsWith(lvl + ':') && v.checked).length;

  const handleChange = useCallback((k, text) => {
    setVals((v) => ({ ...v, [k]: { text, checked: false, correct: false } }));
    setFocusKey(k);
  }, []);

  const handleCheck = useCallback((k, text, pinyin) => {
    if (!text.trim()) return;
    setVals((v) => ({ ...v, [k]: { text, checked: true, correct: norm(text) === norm(pinyin) } }));
    setFocusKey(null);
  }, []);

  const handleFocus = (k) => {
    clearTimeout(blurTimers.current[k]);
    setFocusKey(k);
  };

  const handleBlur = (k) => {
    blurTimers.current[k] = setTimeout(() => {
      setFocusKey((f) => (f === k ? null : f));
    }, 180);
  };

  return (
    <div className="pp-page">
      <div className="page-header">
        <h1 className="page-title">⌨️ Luyện Gõ Pinyin</h1>
        <p className="page-subtitle">Nhập pinyin chính xác cho mỗi từ vựng</p>
      </div>

      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={(l) => { setLvl(l); setPg(0); setFocusKey(null); }} />
        <ProgressBar correct={correct} attempted={attempted} total={data.length} />
      </div>

      <div className="pp-table glass-card">
        <div className="pp-header">
          <div>Nghe</div>
          <div>Nghĩa tiếng Việt</div>
          <div>Nhập Pinyin</div>
          <div>KQ</div>
        </div>
        {slice.map(([hanzi, pinyin, meaning], i) => {
          const k = key(i);
          return (
            <Row
              key={k}
              hanzi={hanzi} pinyin={pinyin} meaning={meaning}
              rowKey={k} val={getVal(k)}
              onChange={(text) => handleChange(k, text)}
              onCheck={(text) => handleCheck(k, text, pinyin)}
              isFocused={focusKey === k}
              onFocus={() => handleFocus(k)}
              onBlur={() => handleBlur(k)}
            />
          );
        })}
      </div>

      <Pagination
        page={pg} pages={pages} perPage={PER} total={data.length}
        onPrev={() => { setPg((p) => Math.max(0, p - 1)); setFocusKey(null); }}
        onNext={() => { setPg((p) => Math.min(pages - 1, p + 1)); setFocusKey(null); }}
      />

      <div className="pp-footer">
        Gõ pinyin → xem gợi ý chữ Hán · Nhấn ▶ để nghe · Enter hoặc "Kiểm tra" để xác nhận
      </div>
    </div>
  );
}
