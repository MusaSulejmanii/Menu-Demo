import React from 'react';
import { Photo } from '../media';

function Welcome({ data, t, loading }) {
  return (
    <section className="welcome">
      <span className="eyebrow">
        {loading ? t.menu.toUpperCase() : `${data.name.toUpperCase()} · ${t.menu.toUpperCase()}`}
      </span>
      <h1>{t.intro}</h1>
      <p>{t.sub}</p>
      <div className="welcome-meta">
        <span>✧ HALAL</span>
        <span>◷ {data.hours}</span>
      </div>
      <span className="decoration" aria-hidden="true">
        ❧
      </span>
    </section>
  );
}

export function MenuContent({
  data,
  lang,
  t,
  txt,
  offline,
  loading,
  error,
  refresh,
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
}) {
  return (
    <main id="menu-content" className="menu">
      {offline && (
        <p role="status" className="cache-notice">
          {lang === 'sq'
            ? 'Po shfaqet menuja e ruajtur. Çmimet mund të jenë ndryshuar.'
            : lang === 'mk'
              ? 'Прикажано е зачуваното мени. Цените можеби се променети.'
              : 'Showing a saved menu. Prices may have changed.'}{' '}
          <button
            aria-label={
              lang === 'sq' ? 'Rifresko menunë' : lang === 'mk' ? 'Освежи мени' : 'Refresh menu'
            }
            onClick={refresh}
          >
            ↻
          </button>
        </p>
      )}
      {!group && !query && <Welcome data={data} t={t} loading={loading} />}
      {loading ? (
        <p className="loading-status" role="status">
          {lang === 'sq'
            ? 'Duke ngarkuar menunë…'
            : lang === 'mk'
              ? 'Менито се вчитува…'
              : 'Loading the menu…'}
        </p>
      ) : error ? (
        <div className="status-panel">
          <h2>
            {lang === 'sq'
              ? 'Menuja është përkohësisht e padisponueshme.'
              : lang === 'mk'
                ? 'Менито не може да се вчита.'
                : 'The menu could not be loaded.'}
          </h2>
          <button className="button" onClick={refresh}>
            {lang === 'sq' ? 'Provo përsëri' : lang === 'mk' ? 'Обиди се повторно' : 'Try again'}
          </button>
        </div>
      ) : (
        <>
          <div className={'navigation ' + (!group ? 'home-navigation' : '')}>
            {group && (
              <nav aria-label={t.menu}>
                <button className="home-link" onClick={home}>
                  ← {t.menu}
                </button>
                {['drinks', 'food', 'mocktails'].map((g) => (
                  <button
                    key={g}
                    className={group === g ? 'selected' : ''}
                    aria-pressed={group === g}
                    onClick={() => choose(g)}
                  >
                    {t[g]}
                  </button>
                ))}
              </nav>
            )}
            <div className="search">
              <span aria-hidden="true">⌕</span>
              <input
                aria-label={t.search}
                placeholder={t.search}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button aria-label={t.cancel} onClick={() => setQuery('')}>
                  ×
                </button>
              )}
            </div>
          </div>
          {cat || query ? (
            <>
              <div className="list-heading">
                <button
                  className="back"
                  aria-label={t.back}
                  onClick={() => {
                    setCat(null);
                    setQuery('');
                  }}
                >
                  ←
                </button>
                <div>
                  <h2>{query ? t.search.replace('…', '') : txt(category?.title)}</h2>
                  <p>
                    {results.length} {t.items}
                  </p>
                </div>
              </div>
              <div className="product-list">
                {results.map((x) => (
                  <button className="product" key={x.id} onClick={() => setDetail(x)}>
                    <Photo src={x.image} sizes="(max-width:650px) 85px,120px" />
                    <div className="product-info">
                      <h3>{txt(x.title)}</h3>
                      <p>{txt(x.description)}</p>
                      <div>
                        <span className="pill">{x.portion}</span>
                        <strong>
                          {x.price} <small>den</small>
                        </strong>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {!results.length && <p className="empty">{t.empty}</p>}
            </>
          ) : !group ? (
            <>
              <div className="section-heading">
                <h2>
                  {lang === 'sq'
                    ? 'Çfarë dëshiron sot?'
                    : lang === 'mk'
                      ? 'Што сакате денес?'
                      : 'What are you in the mood for?'}
                </h2>
                <span className="count">03</span>
              </div>
              <div className="group-grid">
                {data.groups.map((g) => (
                  <button key={g.id} className="group-card" onClick={() => choose(g.id)}>
                    <span className="group-photo">
                      <Photo
                        eager
                        src={g.image}
                        sizes="(max-width:650px) calc((100vw - 50px)/3),262px"
                      />
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                    <h2>
                      {g.id === 'mocktails'
                        ? lang === 'sq'
                          ? 'Kokteje'
                          : lang === 'mk'
                            ? 'Коктели'
                            : 'Mocktails'
                        : t[g.id]}
                    </h2>
                    <small>
                      {g.id === 'mocktails'
                        ? lang === 'sq'
                          ? 'Pa alkool'
                          : lang === 'mk'
                            ? 'Без алкохол'
                            : 'Alcohol free'
                        : lang === 'sq'
                          ? 'Shiko menunë'
                          : lang === 'mk'
                            ? 'Погледни мени'
                            : 'Explore menu'}
                    </small>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="section-heading">
                <h2>{t[group]}</h2>
                <span className="count">
                  {data.categories
                    .filter((c) => c.group === group && !c.hidden)
                    .length.toString()
                    .padStart(2, '0')}
                </span>
              </div>
              <div className="category-grid">
                {data.categories
                  .filter((c) => c.group === group && !c.hidden)
                  .map((c, i) => (
                    <button
                      key={c.id}
                      className="category"
                      style={{ animationDelay: i * 45 + 'ms' }}
                      onClick={() => {
                        setCat(c.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <Photo src={c.image} />
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                      <div>
                        <h3>{txt(c.title)}</h3>
                        <span>
                          {visible.filter((x) => x.category === c.id).length} {t.items}
                        </span>
                      </div>
                    </button>
                  ))}
              </div>
              {!data.categories.some((c) => c.group === group && !c.hidden) && (
                <p className="empty">{t.empty}</p>
              )}
            </>
          )}
          <footer>
            <span className="footer-mark">{data.name.charAt(0)}✦</span>
            <strong>{data.name}</strong>
            <span>
              {t.hours} · {data.hours}
            </span>
          </footer>
        </>
      )}
    </main>
  );
}
