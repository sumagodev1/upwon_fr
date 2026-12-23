import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import Container from '../Container/Container.jsx';
import Eyebrow from '../Eyebrow/Eyebrow.jsx';
import HeadingLines from '../HeadingLines/HeadingLines.jsx';
import Reveal from '../Reveal/Reveal.jsx';
import { youtubeId } from '../../../lib/productMedia.js';

/*
  One large player with the list of videos beside it: a column on desktop, a
  row to swipe through on phones and tablets. Nothing plays, and no video file
  is downloaded, until the visitor picks one.
*/

export default function ProductVideos({ section }) {
  const { eyebrow, headingLines, subtext, items } = section;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef(null);
  const video = items[active];
  const hasMany = items.length > 1;

  const play = (index) => {
    setActive(index);
    setPlaying(true);
    // On a phone the list can be read with the player scrolled out of view.
    const top = stageRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="product-videos"
      className="relative overflow-hidden bg-navy-900 py-16 text-white md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-orange-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 h-[480px] w-[480px] rounded-full bg-white/5 blur-3xl"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <Eyebrow variant="dark">{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            <HeadingLines lines={headingLines} />
          </h2>
          {subtext && (
            <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">{subtext}</p>
          )}
        </Reveal>

        <Reveal
          delay={0.1}
          className={`mt-10 md:mt-14 ${
            hasMany
              ? 'grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_380px]'
              : 'mx-auto max-w-4xl'
          }`}
        >
          <div className="min-w-0">
            <div
              ref={stageRef}
              className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10 md:rounded-3xl"
            >
              {playing ? (
                <Player key={video.id} video={video} />
              ) : (
                <button
                  type="button"
                  onClick={() => play(active)}
                  aria-label={`Play video: ${video.title}`}
                  className="group absolute inset-0 h-full w-full focus-visible:outline-none"
                >
                  <Cover video={video} />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/10" />
                  <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-orange-500 text-white shadow-xl ring-8 ring-white/20 transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-white md:h-20 md:w-20">
                    <Play className="h-7 w-7 translate-x-0.5 fill-current md:h-8 md:w-8" />
                  </span>
                </button>
              )}
            </div>
            <div className="mt-5" aria-live="polite">
              <h3 className="text-xl font-bold text-white md:text-2xl">{video.title}</h3>
              {video.caption && (
                <p className="mt-1.5 text-base leading-relaxed text-white/70">{video.caption}</p>
              )}
            </div>
          </div>

          {hasMany && (
            /* Taken out of the flow on desktop, so a long list scrolls inside
               the player's height instead of stretching the section. */
            <div className="relative min-w-0">
              <ul
                aria-label="Choose a video"
                className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,.3)_transparent] lg:absolute lg:inset-0 lg:mx-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:px-1 lg:py-1 lg:pr-2"
              >
                {items.map((item, index) => (
                  <li key={item.id} className="w-56 shrink-0 snap-start sm:w-64 lg:w-auto">
                    <PlaylistItem
                      item={item}
                      current={index === active}
                      playing={playing && index === active}
                      onSelect={() => play(index)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

function PlaylistItem({ item, current, playing, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Play video: ${item.title}`}
      aria-current={current ? 'true' : undefined}
      className={`group flex h-full w-full flex-col gap-3 rounded-2xl border p-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 lg:flex-row lg:items-center ${
        current
          ? 'border-orange-500 bg-white/10'
          : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
      }`}
    >
      <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-black lg:w-32">
        <Cover video={item} />
        <span
          className={`absolute inset-0 m-auto grid h-8 w-8 place-items-center rounded-full text-white transition-colors ${
            current ? 'bg-orange-500' : 'bg-black/60 group-hover:bg-orange-500'
          }`}
        >
          <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
        </span>
      </span>
      <span className="min-w-0 px-1 pb-1 lg:p-0">
        {playing && (
          <span className="mb-1 block text-xs font-semibold text-orange-400">Now playing</span>
        )}
        <span className="line-clamp-2 text-sm font-semibold leading-snug text-white">
          {item.title}
        </span>
      </span>
    </button>
  );
}

/** What shows before play: the cover, YouTube's own, or the video's first frame. */
function Cover({ video }) {
  const id = youtubeId(video.src);
  const image = video.poster ?? (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null);
  const className = 'absolute inset-0 h-full w-full object-cover';

  return image ? (
    <img src={image} alt="" loading="lazy" decoding="async" className={className} />
  ) : (
    <video
      src={`${video.src}#t=0.5`}
      muted
      playsInline
      preload="metadata"
      tabIndex={-1}
      aria-hidden="true"
      className={className}
    />
  );
}

function Player({ video }) {
  const id = youtubeId(video.src);
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  // Keyboard users stay with the player that replaced the button they pressed.
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  if (failed) {
    return (
      <p className="absolute inset-0 grid place-items-center px-6 text-center text-white/80">
        This video could not be played. Please try another one.
      </p>
    );
  }
  return id ? (
    <iframe
      ref={ref}
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
      title={video.title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className="absolute inset-0 h-full w-full"
    />
  ) : (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster ?? undefined}
      title={video.title}
      controls
      autoPlay
      playsInline
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full bg-black object-contain focus:outline-none"
    />
  );
}
