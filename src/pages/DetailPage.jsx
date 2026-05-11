import { articles, news } from '../data/siteData.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Meta from '../components/Meta.jsx';
import NotFound from './NotFound.jsx';
import Thumb from '../components/Thumb.jsx';
import { getCategoryTitle } from '../utils/routes.js';

export default function DetailPage({ type, id, navigate }) {
  const source = type === 'news' ? news : articles;
  const item = source.find((entry) => entry.id === id);

  if (!item) return <NotFound navigate={navigate} />;

  const categoryTitle = getCategoryTitle(type, item.category);
  const content = item.content || [
    item.excerpt,
    'Это демонстрационная детальная страница материала. Здесь можно разместить полный текст новости, изображения, цитаты и связанные публикации.',
    'В реальном проекте эти данные можно получать из API, CMS или backend-админки.',
  ];

  return (
    <>
      <Breadcrumbs
        navigate={navigate}
        items={[
          { title: type === 'news' ? 'Новости' : 'Статьи', to: type === 'news' ? '/news' : '/articles' },
          { title: categoryTitle },
          { title: item.title },
        ]}
      />

      <article className="detail">
        <div className="detailTitle">
          <h1>{item.title}</h1>
          <Meta item={item} type={type} navigate={navigate} />
        </div>

        <div className="detailBody">
          <Thumb color={item.color} label={categoryTitle} />

          <div className="articleText">
            {content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <blockquote>
              В этом месте можно поставить цитату, рекламный блок или важное примечание редакции.
            </blockquote>
            <p>
              Шаблон подходит и для новостей, и для статей. Отличие задается типом материала и категорией.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
