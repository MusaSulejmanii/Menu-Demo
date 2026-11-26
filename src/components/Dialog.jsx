import React, { useRef } from 'react';
import { useDialog } from '../hooks/useDialog';
export function Dialog({ className, labelledBy, onClose, locked = false, children }) {
  const ref = useRef(null);
  useDialog(ref, onClose, locked);
  return (
    <div
      className="overlay"
      onClick={() => {
        if (!locked) onClose();
      }}
    >
      <section
        ref={ref}
        tabIndex={-1}
        className={className}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </section>
    </div>
  );
}
