import React from 'react';
import { langs } from '../translations';
import { Photo } from '../media';
export function Header({ data, lang, setLang, home }) {
  return (
    <header>
      <div className="header-inner">
        <a href="/" className="brand" onClick={home}>
          {data.logo ? (
            <span className="brand-logo">
              <Photo eager src={data.logo} sizes="45px" />
            </span>
          ) : (
            <span className="brand-icon" aria-hidden="true">
              {data.name.charAt(0)}
              <span>✦</span>
            </span>
          )}
          <span>
            {data.name}
            <small>MENU · HALAL</small>
          </span>
        </a>
        <div
          className="languages"
          role="group"
          aria-label={lang === 'sq' ? 'Gjuha' : lang === 'mk' ? 'Јазик' : 'Language'}
        >
          {langs.map((l) => (
            <button
              key={l}
              aria-pressed={lang === l}
              className={lang === l ? 'active' : ''}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
