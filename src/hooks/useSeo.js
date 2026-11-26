import { useEffect } from 'react';
const descriptions = {
  sq: 'Shiko menunë: ushqime, pije, çaj dhe kokteje pa alkool. Emrat, përshkrimet dhe çmimet në denarë.',
  mk: 'Погледнете го менито: храна, пијалаци, чај и безалкохолни коктели. Описи и цени во денари.',
  en: 'Explore the menu: food, drinks, tea and alcohol-free cocktails, with descriptions and prices in denars.',
};
export function useSeo(data, lang, ready) {
  useEffect(() => {
    const title = ready ? `${data.name} · Menu` : 'Menu · Ushqime dhe pije';
    document.title = title;
    const description = document.querySelector('meta[name="description"]');
    if (description)
      description.content = ready ? `${data.name}. ${descriptions[lang]}` : descriptions[lang];
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = import.meta.env.VITE_SITE_URL || `${location.origin}/`;
    for (const property of ['og:title', 'og:description', 'og:url']) {
      const meta = document.querySelector(`meta[property="${property}"]`);
      if (meta)
        meta.content =
          property === 'og:title'
            ? title
            : property === 'og:url'
              ? canonical.href
              : description.content;
    }
    let schema = document.getElementById('menu-schema');
    if (ready) {
      if (!schema) {
        schema = document.createElement('script');
        schema.type = 'application/ld+json';
        schema.id = 'menu-schema';
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Menu',
        name: `${data.name} · Menu`,
        inLanguage: lang,
        url: canonical.href,
      });
    } else schema?.remove();
    return () => document.getElementById('menu-schema')?.remove();
  }, [data.name, lang, ready]);
}
