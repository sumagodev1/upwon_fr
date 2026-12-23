import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { fetchVideoPopup, INDUSTRIES_VIDEO } from '../../../lib/homePage.js';

const STORAGE_KEY = 'upwon-video-popup-seen';
// A video that is not playing by now would interrupt someone already reading,
// so the popup is dropped and tried again on the next visit.
const LOAD_TIMEOUT_MS = 10000;
const FADE_MS = 400;

function alreadySeen() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    // No storage means no way to show it only once, so never show it.
    return true;
  }
}

/**
 * A short video over the page, the first time a browser opens the site.
 *
 * Settings come from the CMS (Home Page -> Video Popup). The player mounts
 * invisibly and the popup only appears once the video is actually playing, so
 * a visitor never looks at an empty box and the few seconds are all video.
 */
export default function FirstVisitVideoPopup() {
  const [popup, setPopup] = useState(null);
  const [src, setSrc] = useState(null);
  // idle -> loading -> open -> closing -> idle
  const [phase, setPhase] = useState('idle');
  const closeRef = useRef(null);

  useEffect(() => {
    if (alreadySeen()) return undefined;
    let cancelled = false;
    let timer;
    fetchVideoPopup().then((settings) => {
      if (cancelled || !settings) return;
      timer = setTimeout(() => {
        setPopup(settings);
        setSrc(settings.video);
        setPhase('loading');
      }, settings.delaySeconds * 1000);
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const close = useCallback(() => setPhase('closing'), []);

  useEffect(() => {
    if (phase === 'loading') {
      const timer = setTimeout(() => setPhase('idle'), LOAD_TIMEOUT_MS);
      return () => clearTimeout(timer);
    }
    if (phase === 'closing') {
      const timer = setTimeout(() => setPhase('idle'), FADE_MS);
      return () => clearTimeout(timer);
    }
    if (phase !== 'open') return undefined;

    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}

    const timer = setTimeout(close, popup.durationSeconds * 1000);
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [phase, popup, close]);

  if (phase === 'idle') return null;
  const open = phase === 'open';

  return (
    <div
      role="dialog"
      aria-modal={open}
      aria-hidden={!open}
      aria-label="Welcome to UpWon"
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 transition-opacity duration-[400ms] ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-navy-950/75 backdrop-blur-md" onClick={close} />

      <div
        className={`relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-navy-950 shadow-enterprise-lg transition-transform duration-[400ms] motion-reduce:transition-none ${
          open ? 'scale-100' : 'scale-95'
        }`}
      >
        <video
          key={src}
          src={src}
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          onPlaying={() => setPhase((current) => (current === 'loading' ? 'open' : current))}
          onError={() => {
            // The CMS video is gone or unreadable: play the one the site ships.
            if (src !== INDUSTRIES_VIDEO) setSrc(INDUSTRIES_VIDEO);
            else setPhase('idle');
          }}
          className="block aspect-video w-full object-cover"
        />
        {open && (
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close video"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-navy-700 shadow-md transition-colors hover:bg-navy-950 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
