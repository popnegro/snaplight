import { useCallback, useEffect, useState } from 'react';

function readCurrentLocation() {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, '');
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export function useRouter() {
  const [location, setLocation] = useState(readCurrentLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readCurrentLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const nextPath = `${url.pathname}${url.search}${url.hash}`;
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextPath !== currentPath) {
      window.history.pushState({}, '', nextPath);
      setLocation({ pathname: url.pathname, search: url.search, hash: url.hash });
    }
    if (url.hash) {
      if (!scrollToHash(url.hash)) {
        window.requestAnimationFrame(() => {
          if (!scrollToHash(url.hash)) {
            window.setTimeout(() => {
              scrollToHash(url.hash);
            }, 80);
          }
        });
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return {
    pathname: location.pathname,
    search: location.search,
    hash: location.hash,
    searchParams: new URLSearchParams(location.search),
    navigate,
  };
}
