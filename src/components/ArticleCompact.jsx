import Meta from './Meta.jsx';

export default function ArticleCompact({ item, navigate }) {
  return (
    <article className="articleCard">
      <button onClick={() => navigate(`/articles/${item.id}`)}>{item.title}</button>
      <p>{item.excerpt}</p>
      <Meta item={item} type="article" navigate={navigate} />
    </article>
  );
}
