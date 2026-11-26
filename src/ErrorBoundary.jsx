import React from 'react';
const copy = {
  sq: [
    'Menuja hasi një problem.',
    'Provo ta hapësh përsëri.',
    'Rifresko faqen',
    'Kthehu te menuja',
  ],
  mk: ['Се појави проблем со менито.', 'Обидете се повторно.', 'Освежи', 'Назад кон менито'],
  en: [
    'The menu ran into a problem.',
    'Please try opening it again.',
    'Reload page',
    'Back to menu',
  ],
};
export class ErrorBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    const t = copy[document.documentElement.lang] || copy.sq;
    return (
      <main className="status-panel" role="alert">
        <h1>{t[0]}</h1>
        <p>{t[1]}</p>
        <div className="form-actions">
          <button className="button" onClick={() => location.reload()}>
            {t[2]}
          </button>
          <a className="button secondary" href="/">
            {t[3]}
          </a>
        </div>
      </main>
    );
  }
}
