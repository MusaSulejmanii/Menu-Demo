import React, { useCallback, useState } from 'react';
import { ui } from './translations';
import { useLanguage } from './hooks/useLanguage';
import { useSeo } from './hooks/useSeo';
import { Header } from './components/Header';
import { MenuContent } from './components/MenuContent';
import { ProductDialog } from './components/ProductDialog';
import { demoMenu } from './data';

export default function App() {
  const data = demoMenu;
  const [lang, setLang] = useLanguage();
  const [group, setGroup] = useState(null),
    [cat, setCat] = useState(null),
    [query, setQuery] = useState(''),
    [detail, setDetail] = useState(null);

  const t = ui[lang],
    txt = (value) => value?.[lang] || value?.sq || '';

  useSeo(data, lang, true);

  const home = (event) => {
    event?.preventDefault();
    setGroup(null);
    setCat(null);
    setQuery('');
    setDetail(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const choose = (id) => {
    setGroup(id);
    setCat(null);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = useCallback(() => setDetail(null), []);

  const category = data.categories.find((c) => c.id === cat);
  const visible = data.items.filter(
    (item) => !item.hidden && data.categories.some((c) => c.id === item.category && !c.hidden),
  );
  const results = visible.filter((item) =>
    query
      ? `${txt(item.title)} ${txt(item.description)}`.toLowerCase().includes(query.toLowerCase())
      : item.category === cat,
  );

  return (
    <>
      <a className="skip-link" href="#menu-content">
        {lang === 'sq' ? 'Kalo te menuja' : lang === 'mk' ? 'Кон менито' : 'Skip to menu'}
      </a>
      <Header data={data} lang={lang} setLang={setLang} home={home} />
      <MenuContent
        {...{
          data,
          lang,
          t,
          txt,
          offline: false,
          loading: false,
          error: '',
          refresh: () => {},
          group,
          cat,
          query,
          setQuery,
          setCat,
          choose,
          home,
          setDetail,
          category,
          visible,
          results,
        }}
      />
      {detail && (
        <ProductDialog detail={detail} data={data} t={t} txt={txt} onClose={closeDetail} />
      )}
    </>
  );
}
