import React from 'react';
import { Photo } from '../media';
import { Dialog } from './Dialog';
export function ProductDialog({ detail, data, t, txt, onClose }) {
  const setDetail = () => onClose();
  return (
    <Dialog className="detail" labelledBy="product-title" onClose={onClose}>
      <button autoFocus className="close" aria-label={t.cancel} onClick={() => setDetail(null)}>
        ×
      </button>
      <Photo eager src={detail.image} sizes="(max-width:650px) 100vw,480px" />
      <div className="detail-body">
        <span className="eyebrow">
          {txt(data.categories.find((c) => c.id === detail.category)?.title)}
        </span>
        <h2 id="product-title">{txt(detail.title)}</h2>
        <p>{txt(detail.description)}</p>
        <div className="detail-bottom">
          <span>
            <small>{t.portion}</small>
            {detail.portion || '—'}
          </span>
          <strong>
            {detail.price} <small>den</small>
          </strong>
        </div>
      </div>
    </Dialog>
  );
}
