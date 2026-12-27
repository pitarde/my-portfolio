// Stops the page behind a pop-up from scrolling. Returns the function that undoes it.
export function lockPage() {
  const root = document.documentElement;
  const { overflow, paddingRight } = root.style;
  const scrollBar = window.innerWidth - root.clientWidth;
  root.style.overflow = 'hidden';
  root.classList.add('has-popup'); // the backgrounds rest, see restBackgrounds.js
  if (scrollBar > 0) root.style.paddingRight = `${scrollBar}px`; // so nothing jumps sideways
  return () => {
    root.style.overflow = overflow;
    root.classList.remove('has-popup');
    root.style.paddingRight = paddingRight;
  };
}

// Hides the card while its pop-up is open. Returns the function that shows it again.
export function hideCard(card) {
  card.style.visibility = 'hidden';
  return () => {
    card.style.visibility = '';
  };
}

// Moves the pop-up between the card's place on the page and the middle of the
// screen while it turns over. "finished" gives true when it was not interrupted.
export function flyCard(dialog, card, direction) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { finished: Promise.resolve(true), cancel() {} };
  }

  const opening = direction === 'open';
  const flip = dialog.querySelector('.flip');
  const front = dialog.querySelector('.face-front');
  const copy = dialog.querySelector('.card-copy');
  const from = card.getBoundingClientRect();
  const to = flip.getBoundingClientRect();
  const scaleX = from.width / to.width;
  const scaleY = from.height / to.height;
  const moveX = from.left + from.width / 2 - (to.left + to.width / 2);
  const moveY = from.top + from.height / 2 - (to.top + to.height / 2);

  const options = {
    duration: opening ? 1050 : 750,
    easing: opening ? 'cubic-bezier(.5,.05,.2,1)' : 'cubic-bezier(.5,0,.4,1)',
    direction: opening ? 'normal' : 'reverse',
    fill: 'both',
  };

  // A blur that grows is heavy, so on phones only the colour fades in.
  const phone = window.matchMedia('(max-width: 640px)').matches;
  const blur = (value) => (phone ? {} : { backdropFilter: value });

  const animations = [
    flip.animate(
      [
        { transform: `translate(${moveX}px,${moveY}px) scale(${scaleX},${scaleY}) rotateY(-180deg)` },
        { transform: 'translate(0px,0px) scale(1,1) rotateY(0deg)' },
      ],
      options,
    ),
    front.animate(
      [{ borderRadius: `${24 / scaleX}px / ${24 / scaleY}px` }, { borderRadius: '24px / 24px' }],
      options,
    ),
    dialog.animate(
      [
        { backgroundColor: 'rgba(23,12,13,0)', ...blur('blur(0px) saturate(1)') },
        { backgroundColor: phone ? 'rgba(23,12,13,.66)' : 'rgba(23,12,13,.5)', ...blur('blur(22px) saturate(1.4)') },
      ],
      options,
    ),
    ...['.caption', '.close'].map((part) =>
      dialog.querySelector(part).animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], options),
    ),
  ];
  if (copy) {
    // Undo the stretch, so the text looks the same as on the card it came from.
    copy.style.width = `${from.width}px`;
    animations.push(
      copy.animate(
        [{ transform: `scale(${1 / scaleX},${1 / scaleY})` }, { transform: 'scale(1,1)' }],
        options,
      ),
    );
  }

  const cancel = () => animations.forEach((animation) => animation.cancel());
  const finished = Promise.all(animations.map((animation) => animation.finished)).then(
    () => {
      if (opening) cancel(); // it now rests in its normal place
      return true;
    },
    () => false,
  );
  return { finished, cancel };
}
