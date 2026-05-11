export default function Pagination() {
  return (
    <div className="pagination">
      {[1, 2, 3].map((page) => (
        <button key={page} className={page === 1 ? 'active' : ''}>
          {page}
        </button>
      ))}
      <span>...</span>
      <button>73</button>
      <button>»</button>
    </div>
  );
}
