import { useNavigate } from 'react-router-dom';
import { D } from '../../data/hskData';
import { useLearning } from '../../context/LearningContext';
import './Dashboard.css';

const features = [
  { path: '/review', icon: '📝', title: 'Ôn Tập SRS', desc: 'Ôn tập thông minh — hệ thống nhắc nhở từ cần ôn' },
  { path: '/pinyin-practice', icon: '⌨️', title: 'Gõ Pinyin', desc: 'Nhập pinyin cho từ vựng, có gợi ý tự động' },
  { path: '/reading', icon: '📖', title: 'Đọc Hiểu', desc: 'Trắc nghiệm chọn nghĩa tiếng Việt' },
  { path: '/listening', icon: '🎧', title: 'Luyện Nghe', desc: 'Nghe phát âm và chọn nghĩa đúng' },
  { path: '/speaking', icon: '🎤', title: 'Luyện Nói', desc: 'Đọc to và kiểm tra phát âm' },
  { path: '/writing', icon: '✍️', title: 'Luyện Viết', desc: 'Tập viết chữ Hán theo nét' },
  { path: '/flashcard', icon: '🃏', title: 'Flashcard', desc: 'Lật thẻ ôn tập với SRS' },
  { path: '/matching', icon: '🧩', title: 'Ghép Đôi', desc: 'Game ghép chữ Hán với nghĩa' },
  { path: '/pinyin-learn', icon: '🔤', title: 'Học Pinyin', desc: 'Thanh mẫu, vận mẫu, thanh điệu' },
  { path: '/search', icon: '🔍', title: 'Tra Từ', desc: 'Tra cứu từ vựng HSK' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { totalLearned, dueCount, settings, todaySession, loading, allSessions } = useLearning();
  const totalWords = Object.values(D).reduce((s, a) => s + a.length, 0);

  const goalPct = settings.dailyGoal ? Math.min(100, Math.round(todaySession.wordsStudied / settings.dailyGoal * 100)) : 0;
  const accuracy = todaySession.wordsStudied ? Math.round(todaySession.wordsCorrect / todaySession.wordsStudied * 100) : 0;

  // Heatmap last 30 days
  const heatmap = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const sess = allSessions.find(s => s.date === ds);
    heatmap.push({ date: ds, count: sess?.wordsStudied || 0, day: d.getDate() });
  }

  const circumference = 2 * Math.PI * 45;
  const dashOffset = circumference - (goalPct / 100) * circumference;

  return (
    <div className="dash-page">
      <div className="dash-hero">
        <div className="dash-hero-content">
          <h1 className="dash-title"><span className="dash-icon">中</span> Học Tiếng Trung</h1>
          <p className="dash-subtitle">Nền tảng học tiếng Trung toàn diện với {totalWords.toLocaleString()} từ vựng HSK</p>
        </div>
      </div>

      {!loading && (
        <div className="dash-stats-grid">
          <div className="dash-goal-card glass-card">
            <div className="dash-goal-ring">
              <svg viewBox="0 0 100 100" width="120" height="120">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="6" />
                <circle cx="50" cy="50" r="45" fill="none" stroke={goalPct >= 100 ? 'var(--success)' : 'var(--accent)'} strokeWidth="6"
                  strokeDasharray={circumference} strokeDashoffset={dashOffset} strokeLinecap="round"
                  transform="rotate(-90 50 50)" style={{ transition: 'stroke-dashoffset .6s ease' }} />
                <text x="50" y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="20" fontWeight="700">{todaySession.wordsStudied}</text>
                <text x="50" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="10">/{settings.dailyGoal}</text>
              </svg>
            </div>
            <div className="dash-goal-label">Mục tiêu hôm nay</div>
            {goalPct >= 100 && <div className="dash-goal-done">🎉 Hoàn thành!</div>}
          </div>

          <div className="dash-stat-card glass-card">
            <div className="dash-stat-icon">🔥</div>
            <div className="dash-stat-num">{settings.currentStreak}</div>
            <div className="dash-stat-label">Streak ngày</div>
          </div>

          <div className="dash-stat-card glass-card" onClick={() => navigate('/review')} style={{ cursor: 'pointer' }}>
            <div className="dash-stat-icon">📝</div>
            <div className="dash-stat-num" style={{ color: dueCount > 0 ? 'var(--warning)' : 'var(--success)' }}>{dueCount}</div>
            <div className="dash-stat-label">Cần ôn tập</div>
          </div>

          <div className="dash-stat-card glass-card">
            <div className="dash-stat-icon">📚</div>
            <div className="dash-stat-num">{totalLearned}</div>
            <div className="dash-stat-label">Từ đã học</div>
          </div>

          <div className="dash-stat-card glass-card">
            <div className="dash-stat-icon">🎯</div>
            <div className="dash-stat-num">{accuracy}%</div>
            <div className="dash-stat-label">Chính xác hôm nay</div>
          </div>

          <div className="dash-stat-card glass-card">
            <div className="dash-stat-icon">🏆</div>
            <div className="dash-stat-num">{settings.longestStreak}</div>
            <div className="dash-stat-label">Kỷ lục streak</div>
          </div>
        </div>
      )}

      <div className="dash-heatmap glass-card">
        <h3 className="dash-heatmap-title">📅 30 Ngày Gần Đây</h3>
        <div className="dash-heatmap-grid">
          {heatmap.map((h, i) => (
            <div key={i} className="dash-heatmap-cell" title={`${h.date}: ${h.count} từ`}
              style={{ opacity: h.count === 0 ? 0.15 : Math.min(1, 0.3 + h.count / 30) }}>
              <span className="dash-heatmap-day">{h.day}</span>
            </div>
          ))}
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
    </div>
  );
}
