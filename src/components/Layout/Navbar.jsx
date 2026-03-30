import { NavLink } from 'react-router-dom';
import './Navbar.css';

const links = [
  { to: '/', label: 'Dashboard', icon: '📊', end: true },
  { to: '/review', label: 'Ôn Tập', icon: '📝' },
  { to: '/pinyin-practice', label: 'Gõ Pinyin', icon: '⌨️' },
  { to: '/reading', label: 'Đọc Hiểu', icon: '📖' },
  { to: '/listening', label: 'Luyện Nghe', icon: '🎧' },
  { to: '/speaking', label: 'Luyện Nói', icon: '🎤' },
  { to: '/writing', label: 'Luyện Viết', icon: '✍️' },
  { to: '/flashcard', label: 'Flashcard', icon: '🃏' },
  { to: '/matching', label: 'Ghép Đôi', icon: '🧩' },
  { to: '/pinyin-learn', label: 'Học Pinyin', icon: '🔤' },
  { to: '/search', label: 'Tra Từ', icon: '🔍' },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-icon">中</span>
          <span className="brand-text">Học Tiếng Trung</span>
        </NavLink>
        <div className="navbar-links">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">{l.icon}</span>
              <span className="nav-label">{l.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
