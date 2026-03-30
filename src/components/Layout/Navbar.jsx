import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-icon">中</span>
          <span className="brand-text">Học Tiếng Trung</span>
        </div>
        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">📊</span> Dashboard
          </NavLink>
          <NavLink to="/pinyin-practice" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">⌨️</span> Gõ Pinyin
          </NavLink>
          <NavLink to="/reading" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">📖</span> Đọc Hiểu
          </NavLink>
          <NavLink to="/speaking" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🎤</span> Luyện Nói
          </NavLink>
          <NavLink to="/flashcard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🃏</span> Flashcard
          </NavLink>
          <NavLink to="/pinyin-learn" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🔤</span> Học Pinyin
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
