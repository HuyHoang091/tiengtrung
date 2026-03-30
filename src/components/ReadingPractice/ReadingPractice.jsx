import { useState, useCallback, useMemo } from 'react';
import { D } from '../../data/hskData';
import { speak, shuffle } from '../../utils/pinyin';
import { useLearning } from '../../context/LearningContext';
import LevelSelector from '../common/LevelSelector';
import ProgressBar from '../common/ProgressBar';
import Pagination from '../common/Pagination';
import SpeakButton from '../common/SpeakButton';
import './ReadingPractice.css';

const ALL = Object.values(D).flat();
const PER = 10;

function Card({ hanzi, pinyin, meaning, options, selected, onSelect }) {
  return (
    <div className="rp-card glass-card">
      <div className="rp-question">
        <div className="rp-hanzi-row">
          <div className="rp-hanzi">{hanzi}</div>
          <SpeakButton text={hanzi} size={40} />
        </div>
        <div className="rp-pinyin">{pinyin}</div>
      </div>
      <div className="rp-options">
        {options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = opt === meaning;
          let cls = 'rp-option';
          if (selected !== null) {
            if (isCorrect) cls += ' correct';
            else if (isSelected && !isCorrect) cls += ' wrong';
            else cls += ' dimmed';
          }
          return (
            <button key={idx} className={cls} onClick={() => selected === null && onSelect(idx)} disabled={selected !== null}>
              {opt}
              {selected !== null && isCorrect && ' ✓'}
              {selected !== null && isSelected && !isCorrect && ' ✗'}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`rp-result ${options[selected] === meaning ? 'correct' : 'wrong'}`}>
          {options[selected] === meaning ? '✓ Đúng!' : `✗ Sai! Đáp án: ${meaning}`}
        </div>
      )}
    </div>
  );
}

export default function ReadingPractice() {
  const { recordAnswer } = useLearning();
  const [lvl, setLvl] = useState('HSK 1');
  const [pg, setPg] = useState(0);
  const [results, setResults] = useState({});
  const [optionsCache, setOptionsCache] = useState({});

  const data = D[lvl];
  const pages = Math.ceil(data.length / PER);
  const slice = data.slice(pg * PER, (pg + 1) * PER);
  const key = (i) => `${lvl}:${pg * PER + i}`;

  const handleSelect = useCallback((k, idx, hanzi, pinyin, meaning, options) => {
    const ok = options[idx] === meaning;
    setResults((r) => ({ ...r, [k]: { optionIdx: idx, correct: ok } }));
    recordAnswer(hanzi, pinyin, meaning, lvl, ok);
  }, [lvl, recordAnswer]);

  const correct = Object.entries(results).filter(([k, v]) => k.startsWith(lvl + ':') && v.correct).length;
  const attempted = Object.entries(results).filter(([k]) => k.startsWith(lvl + ':')).length;

  const getOptions = useCallback((k, hanzi, meaning) => {
    if (optionsCache[k]) return optionsCache[k];
    const allMeanings = ALL.filter(([h]) => h !== hanzi).map((d) => d[2]);
    const unique = [...new Set(allMeanings)].filter((m) => m !== meaning);
    const wrong = shuffle(unique).slice(0, 3);
    const opts = shuffle([meaning, ...wrong]);
    setOptionsCache((c) => ({ ...c, [k]: opts }));
    return opts;
  }, [optionsCache]);

  return (
    <div className="rp-page">
      <div className="page-header">
        <h1 className="page-title">📖 Luyện Đọc Hiểu</h1>
        <p className="page-subtitle">Chọn nghĩa tiếng Việt đúng cho mỗi từ</p>
      </div>
      <div className="pp-controls">
        <LevelSelector level={lvl} onChange={(l) => { setLvl(l); setPg(0); setResults({}); setOptionsCache({}); }} />
        <ProgressBar correct={correct} attempted={attempted} total={data.length} />
      </div>
      <div className="rp-cards">
        {slice.map(([hanzi, pinyin, meaning], i) => {
          const k = key(i);
          const res = results[k];
          const options = getOptions(k, hanzi, meaning);
          return (
            <Card key={k} hanzi={hanzi} pinyin={pinyin} meaning={meaning} options={options}
              selected={res?.optionIdx ?? null}
              onSelect={(idx) => handleSelect(k, idx, hanzi, pinyin, meaning, options)} />
          );
        })}
      </div>
      <Pagination page={pg} pages={pages} perPage={PER} total={data.length}
        onPrev={() => setPg((p) => Math.max(0, p - 1))}
        onNext={() => setPg((p) => Math.min(pages - 1, p + 1))} />
    </div>
  );
}
