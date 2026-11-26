import React, { useState } from 'react';
import responsiveImages from './responsive-images.json';

const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#e8eddf"/></svg>',
  );

// Demo-only photo component: plain images from /public, no remote data.
export function Photo({
  src,
  eager = false,
  sizes = '(max-width:650px) calc(100vw - 30px),824px',
}) {
  const [failed, setFailed] = useState(null);
  const bad = failed === src;
  const url = src || '';
  return (
    <img
      width="640"
      height="480"
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      src={!bad && url ? url : PLACEHOLDER}
      srcSet={!bad && url ? responsiveImages[url] : undefined}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      data-photo-loaded={Boolean(url && !bad)}
      onError={() => setFailed(src)}
    />
  );
}
