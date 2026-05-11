import Button from '../components/Button.jsx';

export default function NotFound({ navigate }) {
  return (
    <section className="notFound">
      <div>404</div>
      <h1>Страница не найдена</h1>
      <p>Такой страницы нет или ссылка была изменена.</p>

      <div className="notFoundActions">
        <Button onClick={() => navigate('/')}>На главную</Button>
        <Button variant="secondary" onClick={() => navigate('/news')}>Новости</Button>
      </div>
    </section>
  );
}
