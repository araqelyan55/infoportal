import { articleCategories, newsCategories } from '../data/siteData.js';

export function getCategoryTitle(type, slug) {
  const list = type === 'news' ? newsCategories : articleCategories;
  return list.find((item) => item.slug === slug)?.title || 'Категория';
}

export function getDetailPath(type, id) {
  return type === 'news' ? `/news/${id}` : `/articles/${id}`;
}

export function routeToPageType(path) {
  const parts = path.split('/').filter(Boolean);

  if (path === '/') return 'home';
  if (path === '/news') return 'news-list';
  if (path === '/articles') return 'articles-list';
  if (path === '/login') return 'login';
  if (path === '/register') return 'register';
  if (parts[0] === 'news' && parts[1] === 'category' && parts[2]) return 'news-category';
  if (parts[0] === 'articles' && parts[1] === 'category' && parts[2]) return 'articles-category';
  if (parts[0] === 'news' && parts[1]) return 'news-detail';
  if (parts[0] === 'articles' && parts[1]) return 'article-detail';
  if (parts[0] === 'legal' && parts[1]) return 'legal';

  return '404';
}

export function runSmokeTests() {
  const tests = [
    ['home', routeToPageType('/') === 'home'],
    ['news', routeToPageType('/news') === 'news-list'],
    ['articles', routeToPageType('/articles') === 'articles-list'],
    ['login', routeToPageType('/login') === 'login'],
    ['register', routeToPageType('/register') === 'register'],
    ['news category', routeToPageType('/news/category/politics') === 'news-category'],
    ['article category', routeToPageType('/articles/category/law') === 'articles-category'],
    ['news detail', routeToPageType('/news/n1') === 'news-detail'],
    ['article detail', routeToPageType('/articles/a1') === 'article-detail'],
    ['legal', routeToPageType('/legal/policy') === 'legal'],
    ['404', routeToPageType('/wrong/page') === '404'],
  ];

  tests.forEach(([name, ok]) => {
    if (!ok) console.error('Smoke test failed:', name);
  });
}
