export default function TopBar({ navigate }) {
  return (
    <div className="topbar">
      <div className="container topbarInner">
        <div className="socials">
          <span>Find us on social media</span>
          <button>VK</button>
          <button>TG</button>
          <button>OK</button>
        </div>
        <div className="authLinks">
          <button onClick={() => navigate('/login')}>Вход</button>
          <span>|</span>
          <button onClick={() => navigate('/register')}>Регистрация</button>
        </div>
      </div>
    </div>
  );
}
