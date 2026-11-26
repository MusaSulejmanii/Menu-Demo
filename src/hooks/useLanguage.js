import { useEffect, useState } from 'react';
import { langs } from '../translations';

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('menu-demo-language');
      return langs.includes(saved) ? saved : 'sq';
    } catch {
      return 'sq';
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('menu-demo-language', lang);
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [lang]);
  return [lang, setLang];
}
