import { legalPages } from '../data/siteData.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import NotFound from './NotFound.jsx';

export default function LegalPage({ slug, navigate }) {
  const page = legalPages[slug];

  if (!page) return <NotFound navigate={navigate} />;

  return (
    <>
      <Breadcrumbs navigate={navigate} items={[{ title: page.title }]} />

      <section className="legalPage">
        <div className="legalTitle">
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
        </div>

        <div className="articleText">
          <h2>1. Общие положения</h2>
          <p>Это демонстрационный текст юридической страницы. Финальную версию должен подготовить владелец сайта или юрист.</p>

          <h2>2. Данные пользователей</h2>
          <p>Сайт может обрабатывать данные, которые пользователь передает через формы входа, регистрации, подписки или обратной связи.</p>

          <h2>3. Цели обработки</h2>
          <p>Данные могут использоваться для работы аккаунта, комментариев, рассылок, аналитики и улучшения качества сайта.</p>

          <h2>4. Контакты</h2>
          <p>Для связи с администрацией сайта используйте email: info@example.com.</p>
        </div>
      </section>
    </>
  );
}
