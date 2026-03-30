import { useState } from 'react';
import { INITIALS, FINALS, TONES, PINYIN_COMBOS, INITIAL_GUIDE, speak } from '../../utils/pinyin';
import './PinyinLearning.css';

function ToneSection() {
  return (
    <section className="pl-section">
      <h2 className="pl-section-title">🎵 4 Thanh Điệu + Thanh nhẹ</h2>
      <p className="pl-section-desc">Thanh điệu là yếu tố quan trọng nhất trong tiếng Trung. Cùng một âm tiết nhưng khác thanh sẽ có nghĩa hoàn toàn khác.</p>
      <div className="pl-tones">
        {TONES.map((t, i) => (
          <div key={i} className="pl-tone-card glass-card" onClick={() => speak(t.example, 0.6)}>
            <div className="pl-tone-num">{i + 1 <= 4 ? `Thanh ${i + 1}` : 'Thanh nhẹ'}</div>
            <div className="pl-tone-example">{t.example}</div>
            <div className="pl-tone-name">{t.name}</div>
            <div className="pl-tone-desc">{t.desc}</div>
            <div className="pl-tone-meaning">{t.meaning}</div>
            <div className="pl-tone-click">🔊 Click để nghe</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function InitialsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="pl-section">
      <h2 className="pl-section-title">📌 Thanh Mẫu (声母) — 21 phụ âm đầu</h2>
      <p className="pl-section-desc">Thanh mẫu là phụ âm đứng đầu âm tiết. Click vào mỗi ô để xem hướng dẫn phát âm.</p>
      <div className="pl-grid initials">
        {INITIALS.map((ini) => (
          <button
            key={ini}
            className={`pl-cell glass-card ${selected === ini ? 'active' : ''}`}
            onClick={() => { setSelected(selected === ini ? null : ini); speak(ini + 'ā', 0.6); }}
          >
            <span className="pl-cell-main">{ini}</span>
          </button>
        ))}
      </div>
      {selected && INITIAL_GUIDE[selected] && (
        <div className="pl-guide glass-card">
          <strong>{selected}</strong>: {INITIAL_GUIDE[selected]}
        </div>
      )}
    </section>
  );
}

function FinalsSection() {
  return (
    <section className="pl-section">
      <h2 className="pl-section-title">📌 Vận Mẫu (韵母) — Nguyên âm</h2>
      <p className="pl-section-desc">Vận mẫu là phần nguyên âm của âm tiết, đứng sau thanh mẫu. Click để nghe.</p>
      <div className="pl-grid finals">
        {FINALS.map((fin) => (
          <button
            key={fin}
            className="pl-cell glass-card"
            onClick={() => speak(fin, 0.6)}
          >
            <span className="pl-cell-main">{fin}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ComboTable() {
  const [hoveredCombo, setHoveredCombo] = useState(null);
  const displayFinals = ['a','o','e','i','u','ü','ai','ei','ao','ou','an','en','ang','eng','ong'];

  return (
    <section className="pl-section">
      <h2 className="pl-section-title">📊 Bảng Kết Hợp Thanh Mẫu + Vận Mẫu</h2>
      <p className="pl-section-desc">Click vào ô để nghe phát âm. Ô sáng = kết hợp hợp lệ.</p>
      <div className="pl-combo-scroll">
        <table className="pl-combo-table">
          <thead>
            <tr>
              <th className="pl-combo-corner"></th>
              {displayFinals.map((f) => (
                <th key={f} className="pl-combo-header">{f}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INITIALS.map((ini) => (
              <tr key={ini}>
                <td className="pl-combo-row-header">{ini}</td>
                {displayFinals.map((fin) => {
                  const valid = PINYIN_COMBOS[ini]?.includes(fin);
                  const combo = ini + fin;
                  const isHovered = hoveredCombo === combo;
                  return (
                    <td
                      key={fin}
                      className={`pl-combo-cell ${valid ? 'valid' : 'invalid'} ${isHovered ? 'hovered' : ''}`}
                      onMouseEnter={() => valid && setHoveredCombo(combo)}
                      onMouseLeave={() => setHoveredCombo(null)}
                      onClick={() => valid && speak(combo, 0.6)}
                    >
                      {valid ? combo : '–'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TonePractice() {
  const [current, setCurrent] = useState(null);
  const [answer, setAnswer] = useState(null);

  const syllables = ['ma','ba','da','la','shi','chi','ge','ke','he','ji','qu','xi'];
  const toneMarks = ['ā','á','ǎ','à'];

  const generate = () => {
    const syl = syllables[Math.floor(Math.random() * syllables.length)];
    const toneIdx = Math.floor(Math.random() * 4);
    setCurrent({ syllable: syl, toneIdx, spoken: syl + toneMarks[toneIdx] });
    setAnswer(null);
  };

  const check = (idx) => {
    setAnswer(idx);
  };

  return (
    <section className="pl-section">
      <h2 className="pl-section-title">🎯 Bài Tập Phân Biệt Thanh Điệu</h2>
      <p className="pl-section-desc">Nghe và chọn thanh điệu đúng</p>

      <div className="pl-practice-area glass-card">
        {!current ? (
          <button className="pl-start-btn" onClick={generate}>Bắt đầu luyện tập</button>
        ) : (
          <>
            <button className="sp-record-btn" onClick={() => speak(current.spoken, 0.5)} style={{marginBottom: 20}}>
              🔊 Nghe lại
            </button>
            <div className="pl-tone-options">
              {[1, 2, 3, 4].map((t) => {
                let cls = 'pl-tone-opt';
                if (answer !== null) {
                  if (t - 1 === current.toneIdx) cls += ' correct';
                  else if (t - 1 === answer && answer !== current.toneIdx) cls += ' wrong';
                }
                return (
                  <button
                    key={t}
                    className={cls}
                    onClick={() => answer === null && check(t - 1)}
                    disabled={answer !== null}
                  >
                    Thanh {t}
                  </button>
                );
              })}
            </div>
            {answer !== null && (
              <div className={`rp-result ${answer === current.toneIdx ? 'correct' : 'wrong'}`} style={{marginTop: 16}}>
                {answer === current.toneIdx
                  ? `✓ Đúng! "${current.spoken}" là Thanh ${current.toneIdx + 1}`
                  : `✗ Sai! Đáp án: Thanh ${current.toneIdx + 1} — "${current.spoken}"`}
              </div>
            )}
            {answer !== null && (
              <button className="pl-next-btn" onClick={generate} style={{marginTop: 12}}>Câu tiếp →</button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default function PinyinLearning() {
  const [tab, setTab] = useState('tones');

  return (
    <div className="pl-page">
      <div className="page-header">
        <h1 className="page-title">🔤 Học Phát Âm Pinyin</h1>
        <p className="page-subtitle">Nắm vững hệ thống phiên âm Pinyin — nền tảng của việc học tiếng Trung</p>
      </div>

      <div className="pl-tabs">
        {[
          ['tones', '🎵 Thanh Điệu'],
          ['initials', '📌 Thanh Mẫu'],
          ['finals', '📌 Vận Mẫu'],
          ['combo', '📊 Kết Hợp'],
          ['practice', '🎯 Bài Tập'],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`pl-tab ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'tones' && <ToneSection />}
      {tab === 'initials' && <InitialsSection />}
      {tab === 'finals' && <FinalsSection />}
      {tab === 'combo' && <ComboTable />}
      {tab === 'practice' && <TonePractice />}
    </div>
  );
}
