import { articleCategories, articles, news, newsCategories } from '../data/siteData.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CategoryButtons from '../components/CategoryButtons.jsx';
import ContentBlock from '../components/ContentBlock.jsx';
import NewsRow from '../components/NewsRow.jsx';
import Pagination from '../components/Pagination.jsx';

export default function ListingPage({ type, categorySlug, navigate }) {
  const isNews = type === 'news';
  const source = isNews ? news : articles;
  const categories = isNews ? newsCategories : articleCategories;
  const category = categorySlug ? categories.find((item) => item.slug === categorySlug) : null;
  const items = categorySlug ? source.filter((item) => item.category === categorySlug) : source;
  const title = category ? category.title : isNews ? 'Новости' : 'Статьи';
  const description = category?.description || (isNews ? 'Список всех новостей сайта.' : 'Список всех статей сайта.');

  return (
    <>
      <Breadcrumbs navigate={navigate} items={[{ title }]} />

      <ContentBlock title={title}>
        <p className="pageDescription">{description}</p>

        <CategoryButtons
          categories={categories}
          base={isNews ? '/news' : '/articles'}
          active={categorySlug}
          navigate={navigate}
        />

        <div className="rows withMargin">
          {items.map((item) => (
            <NewsRow key={item.id} item={item} type={type} navigate={navigate} />
          ))}
        </div>

        {isNews && <Pagination />}
      </ContentBlock>
    </>
  );
}
