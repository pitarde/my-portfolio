import { useLayoutEffect, useRef } from 'react';
import { flyCard, hideCard, lockPage } from './flipAnimation.js';

// A pop-up that starts as the clicked card, flips over and lands in the middle.
// The page behind is blurred, cannot be reached and does not scroll.
export default function FlipDialog({ card, kind, label, front, caption, onClose, children }) {
  const dialogRef = useRef(null);
  const busyRef = useRef(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const unlockPage = lockPage();
    dialog.showModal();
    const showCard = hideCard(card);

    busyRef.current = true;
    const flight = flyCard(dialog, card, 'open');
    flight.finished.then((landed) => {
      if (landed) busyRef.current = false;
    });

    return () => {
      flight.cancel();
      dialog.close();
      showCard();
      unlockPage();
      card.querySelector('[data-opens]').focus({ preventScroll: true });
    };
  }, [card]);

  const close = async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    await flyCard(dialogRef.current, card, 'close').finished;
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={`viewer ${kind}`}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault(); // Esc: play the closing flip first
        close();
      }}
      onClick={(event) => {
        if (!event.target.closest('.flip, .caption, .close')) close();
      }}
    >
      <button type="button" className="close" aria-label="Close" onClick={close}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>
      <div className="flip">
        <div className="face face-front" aria-hidden="true">{front}</div>
        <div className="face face-back">{children}</div>
      </div>
      <div className="caption">{caption}</div>
    </dialog>
  );
}
