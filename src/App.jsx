import { useMemo } from 'react';

import Layout from './components/Layout.jsx';
import AuthPage from './pages/AuthPage.jsx';
import DetailPage from './pages/DetailPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import ListingPage from './pages/ListingPage.jsx';
import NotFound from './pages/NotFound.jsx';

import { useHashRoute } from './hooks/useHashRoute.js';
import { runSmokeTests } from './utils/routes.js';

runSmokeTests();

export default function App() {
  const { path, navigate } = useHashRoute();

  const page = useMemo(() => {
    const parts = path.split('/').filter(Boolean);

    if (path === '/') return <HomePage navigate={navigate} />;
    if (path === '/news') return <ListingPage type="news" navigate={navigate} />;
    if (path === '/articles') return <ListingPage type="article" navigate={navigate} />;
    if (path === '/login') return <AuthPage mode="login" navigate={navigate} />;
    if (path === '/register') return <AuthPage mode="register" navigate={navigate} />;

    if (parts[0] === 'news' && parts[1] === 'category' && parts[2]) {
      return <ListingPage type="news" categorySlug={parts[2]} navigate={navigate} />;
    }

    if (parts[0] === 'articles' && parts[1] === 'category' && parts[2]) {
      return <ListingPage type="article" categorySlug={parts[2]} navigate={navigate} />;
    }

    if (parts[0] === 'news' && parts[1]) {
      return <DetailPage type="news" id={parts[1]} navigate={navigate} />;
    }

    if (parts[0] === 'articles' && parts[1]) {
      return <DetailPage type="article" id={parts[1]} navigate={navigate} />;
    }

    if (parts[0] === 'legal' && parts[1]) {
      return <LegalPage slug={parts[1]} navigate={navigate} />;
    }

    return <NotFound navigate={navigate} />;
  }, [path, navigate]);

  const withoutSidebar = path === '/login' || path === '/register';

  return (
    <Layout navigate={navigate} path={path} withSidebar={!withoutSidebar}>
      {page}
    </Layout>
  );
}
