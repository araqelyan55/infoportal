import { useState } from 'react';
import TopBar from './TopBar.jsx';

export default function Header({ navigate, path }) {
  const [open, setOpen] = useState(false);

  const nav = [
    { title: 'Главная', to: '/' },
    { title: 'Новости', to: '/news' },
    { title: 'Статьи', to: '/articles' },
    { title: 'О нас', to: '/legal/disclaimer' },
  ];

  const go = (to) => {
    navigate(to);
    setOpen(false);
  };

  return (
    <>
      <TopBar navigate={navigate} />
      <header className="header">
        <div className="container headerMain">
          <button className="logo" onClick={() => go('/')}>
            <span className="logoBox">IT</span>
            <span>
              <span className="logoTitle">ИнфоПортал</span>
              <span className="logoSubtitle">новости, статьи и полезная информация</span>
            </span>
          </button>
          <button className="mobileMenu" onClick={() => setOpen((value) => !value)}>
            {open ? '×' : '☰'}
          </button>
        </div>

        <nav className="mainNav">
          <div className="container navInner">
            {nav.map((item) => (
              <button
                key={item.to}
                className={path === item.to ? 'active' : ''}
                onClick={() => go(item.to)}
              >
                {item.title}
              </button>
            ))}
          </div>

          {open && (
            <div className="mobileNav">
              {nav.map((item) => (
                <button key={item.to} onClick={() => go(item.to)}>
                  {item.title}
                </button>
              ))}
              <div className="mobileSearch">
                <input placeholder="Искать" />
                <button>Поиск</button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
