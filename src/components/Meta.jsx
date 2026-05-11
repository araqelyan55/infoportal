import { getCategoryTitle } from '../utils/routes.js';

export default function Meta({ item, type, navigate }) {
  const categoryTitle = getCategoryTitle(type, item.category);
  const categoryPath = type === 'news'
    ? `/news/category/${item.category}`
    : `/articles/category/${item.category}`;

  return (
    <div className="meta">
      <button onClick={() => navigate(categoryPath)}>{categoryTitle}</button>
      <span>👁 {item.views}</span>
      <span>👤 {item.author}</span>
      <span>📅 {item.date}</span>
      <span>💬 {item.comments}</span>
    </div>
  );
}
