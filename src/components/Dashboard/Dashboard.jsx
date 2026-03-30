import { D } from '../../data/hskData';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const features = [
  { path: '/pinyin-practice', icon: '⌨️', title: 'Gõ Pinyin', desc: 'Nhập pinyin cho từ vựng, có gợi ý tự động' },
  { path: '/reading', icon: '📖', title: 'Đọc Hiểu', desc: 'Trắc nghiệm chọn nghĩa tiếng Việt' },
  { path: '/speaking', icon: '🎤', title: 'Luyện Nói', desc: 'Đọc to và kiểm tra phát âm bằng microphone' },
  { path: '/flashcard', icon: '🃏', title: 'Flashcard', desc: 'Lật thẻ ôn tập, đánh dấu từ đã thuộc' },
  { path: '/pinyin-learn', icon: '🔤', title: 'Học Pinyin', desc: 'Bảng thanh mẫu, vận mẫu, 4 thanh điệu' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const totalWords = Object.values(D).reduce((sum, arr) => sum + arr.length, 0);
  const levels = Object.keys(D);

  return (
    <div className="dash-page">
      <div className="dash-hero">
        <div className="dash-hero-content">
          <h1 className="dash-title">
            <span className="dash-icon">中</span>
            Học Tiếng Trung
          </h1>
          <p className="dash-subtitle">
            Nền tảng học tiếng Trung toàn diện với {totalWords.toLocaleString()} từ vựng HSK
          </p>
        </div>
        <div className="dash-stats-row">
          {levels.map((l) => (
            <div key={l} className="dash-stat glass-card">
              <div className="dash-stat-num">{D[l].length}</div>
              <div className="dash-stat-label">{l}</div>
            </div>
          ))}
          <div className="dash-stat glass-card highlight">
            <div className="dash-stat-num">{totalWords}</div>
            <div className="dash-stat-label">Tổng từ</div>
          </div>
        </div>
      </div>

      <h2 className="dash-section-title">Các chế độ luyện tập</h2>
      <div className="dash-features">
        {features.map((f) => (
          <div key={f.path} className="dash-feature glass-card" onClick={() => navigate(f.path)}>
            <div className="dash-feature-icon">{f.icon}</div>
            <div className="dash-feature-info">
              <div className="dash-feature-title">{f.title}</div>
              <div className="dash-feature-desc">{f.desc}</div>
            </div>
            <div className="dash-feature-arrow">→</div>
          </div>
        ))}
      </div>

      <div className="dash-tips glass-card">
        <h3 className="dash-tips-title">💡 Mẹo học hiệu quả</h3>
        <div className="dash-tips-grid">
          <div className="dash-tip">
            <div className="dash-tip-icon">🔁</div>
            <div className="dash-tip-text"><strong>Ôn tập spaced repetition</strong> — Ôn lại từ sai thường xuyên hơn để nhớ lâu</div>
          </div>
          <div className="dash-tip">
            <div className="dash-tip-icon">👂</div>
            <div className="dash-tip-text"><strong>Nghe + Nói</strong> — Kết hợp nghe phát âm và luyện nói mỗi ngày</div>
          </div>
          <div className="dash-tip">
            <div className="dash-tip-icon">📝</div>
            <div className="dash-tip-text"><strong>Viết ra</strong> — Gõ pinyin giúp ghi nhớ cách viết chính xác</div>
          </div>
          <div className="dash-tip">
            <div className="dash-tip-icon">🃏</div>
            <div className="dash-tip-text"><strong>Flashcard</strong> — Dùng thẻ lật để kiểm tra bản thân nhanh chóng</div>
          </div>
        </div>
      </div>
    </div>
  );
}
