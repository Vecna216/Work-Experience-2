import React, { useEffect, useRef } from "react";

export default function Dialog({ title, onClose, children, footer }) {
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;

    const first = panelRef.current?.querySelector("input, select, button");
    first?.focus();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

 useEffect(() => {
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  function onKey(event) {
    if (event.key === "Escape") onClose();
  }

  document.addEventListener("keydown", onKey);

  return () => {
    document.removeEventListener("keydown", onKey);
    document.body.style.overflow = previousOverflow;
  };
}, [onClose]);


  return (
    <div
      className='dialog-backdrop'
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          onClose();
        }
      }}
    >
      <div
        className='dialog'
        role='dialog'
        aria-modal='true'
        aria-label={title}
        ref={panelRef}
      >
        <div className='dialog__head'>
          <h3 className='dialog__title'>{title}</h3>
          <button
            type='button'
            className='dialog__close'
            onClick={onClose}
            aria-label='Close'
          >
            ×
          </button>
        </div>
        <div className='dialog__body'>{children}</div>
        {footer && <div className='dialog__foot'>{footer}</div>}
      </div>
    </div>
  );
}
