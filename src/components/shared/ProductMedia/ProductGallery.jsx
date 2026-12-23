import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Container from '../Container/Container.jsx';
import Eyebrow from '../Eyebrow/Eyebrow.jsx';
import HeadingLines from '../HeadingLines/HeadingLines.jsx';
import Reveal from '../Reveal/Reveal.jsx';

/*
  A mosaic of pictures. Clicking one opens it full size, with arrows, the
  keyboard or a swipe to move through the rest.
*/

const SPAN = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6' };

/**
 * How many of the six desktop columns each tile takes. Every row adds up to
 * six, so the mosaic has no gap at the end however many pictures there are.
 */
function tileSpans(count) {
  if (count === 1) return [6];
  if (count === 2) return [3, 3];
  if (count === 3) return [2, 2, 2];
  const opening = { 0: [4, 2, 2, 4, 3, 3], 1: [4, 2, 2, 4], 2: [4, 2] }[count % 3];
  return [...opening, ...Array(count - opening.length).fill(2)];
}

export default function ProductGallery({ section }) {
  const { eyebrow, headingLines, subtext, items } = section;
  const [open, setOpen] = useState(null);
  const tiles = useRef([]);
  const spans = tileSpans(items.length);
  const oddCount = items.length % 2 === 1;

  const close = useCallback(() => {
    setOpen((index) => {
      if (index !== null) tiles.current[index]?.focus({ preventScroll: true });
      return null;
    });
  }, []);

  return (
    <section id="product-gallery" className="bg-white py-16 md:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-3xl font-bold leading-tight text-navy-900 md:text-4xl lg:text-5xl">
            <HeadingLines lines={headingLines} />
          </h2>
          {subtext && (
            <p className="mt-4 text-base leading-relaxed text-navy-900/70 md:text-lg">{subtext}</p>
          )}
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-6 lg:gap-5">
          {items.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              delay={(index % 3) * 0.06}
              className={`${oddCount && index === 0 ? 'col-span-2' : ''} ${SPAN[spans[index]]}`}
            >
              <button
                type="button"
                ref={(node) => {
                  tiles.current[index] = node;
                }}
                onClick={() => setOpen(index)}
                aria-label={`Open image: ${item.title}`}
                className={`group relative block w-full overflow-hidden rounded-2xl bg-navy-900/5 text-left ring-1 ring-navy-900/10 transition-shadow duration-300 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 lg:aspect-auto lg:h-72 ${
                  oddCount && index === 0 ? 'aspect-video' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent px-3 pb-3 pt-10 sm:px-5 sm:pb-4 sm:pt-14">
                  <span className="line-clamp-2 text-sm font-semibold leading-snug text-white sm:text-base">
                    {item.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 hidden h-9 w-9 place-items-center rounded-full bg-white text-navy-900 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:grid"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </Container>

      {open !== null && (
        <Lightbox items={items} index={open} onChange={setOpen} onClose={close} />
      )}
    </section>
  );
}

const SWIPE_PX = 50;

function Lightbox({ items, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const count = items.length;
  const item = items[index];

  const step = useCallback(
    (by) => onChange((index + by + count) % count),
    [index, count, onChange],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && count > 1) step(1);
      else if (e.key === 'ArrowLeft' && count > 1) step(-1);
      else if (e.key === 'Tab') {
        // Keep Tab on the dialog's own buttons.
        const buttons = [...dialogRef.current.querySelectorAll('button')];
        const at = buttons.indexOf(document.activeElement);
        e.preventDefault();
        buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count, onClose, step]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const arrow =
    'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[200] flex flex-col bg-black/95"
      onTouchStart={(e) => {
        touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null || count < 2) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <span className="text-sm font-semibold text-white/80">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="grid h-11 w-11 place-items-center rounded-full bg-white/15 transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1 px-2 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          key={item.id}
          src={item.src}
          alt={item.title}
          className="pointer-events-none mx-auto h-full w-full select-none object-contain"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className={`${arrow} left-3 sm:left-5`}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className={`${arrow} right-3 sm:right-5`}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="px-6 py-5 text-center text-white" aria-live="polite">
        <p className="text-base font-semibold sm:text-lg">{item.title}</p>
        {item.caption && <p className="mt-1 text-sm text-white/70 sm:text-base">{item.caption}</p>}
      </div>
    </div>,
    document.body,
  );
}
