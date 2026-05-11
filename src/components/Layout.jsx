import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children, navigate, path, withSidebar = true }) {
  return (
    <div className="site">
      <Header navigate={navigate} path={path} />
      <main className="container page">
        {withSidebar ? (
          <div className="contentGrid">
            <div>{children}</div>
            <Sidebar navigate={navigate} />
          </div>
        ) : (
          children
        )}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
