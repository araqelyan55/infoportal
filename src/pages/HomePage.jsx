import { articles, news } from '../data/siteData.js';
import ArticleCompact from '../components/ArticleCompact.jsx';
import Button from '../components/Button.jsx';
import ContentBlock from '../components/ContentBlock.jsx';
import NewsRow from '../components/NewsRow.jsx';
import Pagination from '../components/Pagination.jsx';

function Hero({ navigate }) {
  return (
    <section className="hero">
      <div className="heroBanner">
        <p>Popular goods</p>
        <h1>ИнфоПортал — новости, статьи и полезные материалы</h1>
        <span>
          Здесь можно разместить описание сайта, главные категории,
          призыв перейти в каталог или на страницу с важными материалами.
        </span>
        <Button variant="light" onClick={() => navigate('/articles')}>
          Перейти в каталог
        </Button>
      </div>
      <p className="heroText">
        Информационный портал с новостями и статьями. В шаблоне есть главная,
        список новостей, категории новостей, список статей, категории статей,
        детальная страница, вход, регистрация и юридические страницы.
      </p>
    </section>
  );
}

export default function HomePage({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />

      <ContentBlock title="Новости" action="Все новости" onAction={() => navigate('/news')}>
        <div className="rows">
          {news.map((item) => (
            <NewsRow key={item.id} item={item} type="news" navigate={navigate} />
          ))}
        </div>
        <Pagination />
      </ContentBlock>

      <ContentBlock title="Статьи" action="Все статьи" onAction={() => navigate('/articles')}>
        <div className="articleGrid">
          {articles.map((item) => (
            <ArticleCompact key={item.id} item={item} navigate={navigate} />
          ))}
        </div>
      </ContentBlock>
    </>
  );
}
