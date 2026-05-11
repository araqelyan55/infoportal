import Meta from './Meta.jsx';
import Thumb from './Thumb.jsx';
import { getCategoryTitle, getDetailPath } from '../utils/routes.js';

export default function NewsRow({ item, type, navigate }) {
  const categoryTitle = getCategoryTitle(type, item.category);

  return (
    <article className="newsRow">
      <button className="thumbBtn" onClick={() => navigate(getDetailPath(type, item.id))}>
        <Thumb color={item.color} label={categoryTitle} />
      </button>

      <div>
        <h3>
          <button onClick={() => navigate(getDetailPath(type, item.id))}>
            {item.title}
          </button>
        </h3>
        <p>
          {item.excerpt}{' '}
          <button className="readMore" onClick={() => navigate(getDetailPath(type, item.id))}>
            Читать дальше »
          </button>
        </p>
        <Meta item={item} type={type} navigate={navigate} />
      </div>
    </article>
  );
}
