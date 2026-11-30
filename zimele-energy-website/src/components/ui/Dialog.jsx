import { useEffect, useId, useRef } from 'react';
import './Dialog.css';

export default function Dialog({
  open,
  onClose,
  title,
  children,
  className = '',
  visual,
  eyebrow,
}) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = ref.current;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {visual && (
        <aside className="dialog__visual" aria-hidden="true">
          {visual}
        </aside>
      )}
      <section className="dialog__panel">
        <button
          type="button"
          className="icon-button dialog__close"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <span className="close-mark" />
        </button>
        {eyebrow && <p className="dialog__eyebrow">{eyebrow}</p>}
        <h2 id={titleId}>{title}</h2>
        {children}
      </section>
    </dialog>
  );
}
