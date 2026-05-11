import Widget from './Widget.jsx';
import Button from './Button.jsx';
import { articles, news } from '../data/siteData.js';
import { getDetailPath } from '../utils/routes.js';

function LoginMiniForm({ navigate }) {
  return (
    <div className="miniForm">
      <input placeholder="Логин" />
      <input placeholder="Пароль" type="password" />
      <Button className="full" onClick={() => navigate('/login')}>Войти</Button>
      <button className="linkBtn" onClick={() => navigate('/register')}>Создать аккаунт</button>
    </div>
  );
}

function SmallList({ items, type, navigate }) {
  return (
    <div className="smallList">
      {items.map((item) => (
        <button key={item.id} onClick={() => navigate(getDetailPath(type, item.id))}>
          {item.title}
        </button>
      ))}
    </div>
  );
}

function CalendarBox() {
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  return (
    <div className="calendar">
      <div className="calendarTitle">« Май 2026 »</div>
      <div className="calendarGrid calendarHead">
        {weekDays.map((day) => <div key={day}>{day}</div>)}
      </div>
      <div className="calendarGrid">
        <div /><div /><div /><div />
        {days.map((day) => (
          <div key={day} className={day === 11 ? 'today' : ''}>
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Sidebar({ navigate }) {
  return (
    <aside className="sidebar">
      <Widget title="Поиск">
        <div className="miniSearch">
          <input placeholder="Поиск по сайту" />
          <button>OK</button>
        </div>
      </Widget>

      <Widget title="Вход на сайт">
        <LoginMiniForm navigate={navigate} />
      </Widget>

      <Widget title="Интересные новости">
        <SmallList items={news.slice(0, 5)} type="news" navigate={navigate} />
      </Widget>

      <Widget title="Полезные статьи">
        <SmallList items={articles.slice(0, 5)} type="article" navigate={navigate} />
      </Widget>

      <Widget title="Наши соц.сети">
        <div className="socialList">
          <a href="#" onClick={(event) => event.preventDefault()}>Телеграм</a>
          <a href="#" onClick={(event) => event.preventDefault()}>ВКонтакте</a>
          <a href="#" onClick={(event) => event.preventDefault()}>Одноклассники</a>
        </div>
      </Widget>

      <Widget title="Календарь">
        <CalendarBox />
      </Widget>
    </aside>
  );
}
