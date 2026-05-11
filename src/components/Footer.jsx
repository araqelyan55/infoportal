export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <div className="footerLogo">ИнфоПортал</div>
          <p>
            Статичный React-фронт новостного сайта с главной, списками,
            категориями, детальной страницей, входом, регистрацией и юридическими страницами.
          </p>
        </div>

        <div>
          <h4>Меню</h4>
          <button onClick={() => navigate('/news')}>Новости</button>
          <button onClick={() => navigate('/articles')}>Статьи</button>
          <button onClick={() => navigate('/login')}>Вход</button>
        </div>

        <div>
          <h4>Документы</h4>
          <button onClick={() => navigate('/legal/policy')}>Политика</button>
          <button onClick={() => navigate('/legal/consent')}>Согласие</button>
          <button onClick={() => navigate('/legal/cookie')}>Cookie</button>
          <button onClick={() => navigate('/legal/disclaimer')}>Disclaimer</button>
        </div>
      </div>
      <div className="copyright">Copyright ИнфоПортал © 2026</div>
    </footer>
  );
}
