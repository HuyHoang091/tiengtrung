import './Pagination.css';

export default function Pagination({ page, pages, perPage, total, onPrev, onNext }) {
  return (
    <div className="pagination">
      <button className="page-btn" onClick={onPrev} disabled={page === 0}>← Trước</button>
      <span className="page-info">
        {page + 1} / {pages} &nbsp;·&nbsp; từ {page * perPage + 1}–{Math.min((page + 1) * perPage, total)} / {total}
      </span>
      <button className="page-btn" onClick={onNext} disabled={page >= pages - 1}>Tiếp →</button>
    </div>
  );
}
