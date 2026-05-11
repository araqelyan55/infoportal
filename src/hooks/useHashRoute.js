import { useEffect, useState } from 'react';

export function useHashRoute() {
  const getPath = () => window.location.hash.replace('#', '') || '/';
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const onHashChange = () => setPath(getPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (to) => {
    window.location.hash = to;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { path, navigate };
}
