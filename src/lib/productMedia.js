// The videos and images sections of a product page, read from the Upwon admin
// API.
//
// The same rules as lib/posPage.js: never run during the prerender and never
// throw. There is no built-in copy to fall back to on purpose - each section
// can be hidden in the admin, and showing one until the API answers would make
// a hidden section flash on the page.

import { useEffect, useState } from 'react';

const BASE =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE_URL) ||
  '';

const NOTHING = { videos: null, images: null };

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);

/** A path on this site, or an http(s) address. */
const safeSrc = (value) => {
  const src = text(value);
  return src && /^(https?:\/\/|\/(?![/\\]))/i.test(src) ? src : null;
};

function readSection(section) {
  if (!section || !Array.isArray(section.headingLines) || !Array.isArray(section.items)) {
    return null;
  }
  const items = section.items
    .map((item) => ({
      id: item?.id,
      title: text(item?.title),
      caption: text(item?.caption),
      src: safeSrc(item?.src),
      poster: safeSrc(item?.poster),
    }))
    .filter((item) => item.id && item.title && item.src);
  if (items.length === 0) return null;
  return {
    eyebrow: text(section.eyebrow),
    headingLines: section.headingLines,
    subtext: text(section.subtext),
    items,
  };
}

async function load(slug) {
  try {
    const res = await fetch(`${BASE}/public/product-media/${slug}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return NOTHING;
    const body = await res.json();
    if (!body || body.success !== true || !body.data) return NOTHING;
    return { videos: readSection(body.data.videos), images: readSection(body.data.images) };
  } catch {
    return NOTHING;
  }
}

/** Each half is null when it is hidden, empty or could not be read. */
export function useProductMedia(slug) {
  const [media, setMedia] = useState(NOTHING);

  useEffect(() => {
    if (!BASE) return undefined;
    let active = true;
    load(slug).then((result) => {
      if (active) setMedia(result);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  return media;
}

const YOUTUBE_HOSTS = [
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
];

/** The video id in a YouTube link, or null for any other kind of source. */
export function youtubeId(src) {
  let url;
  try {
    url = new URL(src);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.includes(host)) return null;
  const [first, second] = url.pathname.split('/').filter(Boolean);
  let id = null;
  if (host === 'youtu.be') id = first;
  else if (first === 'watch') id = url.searchParams.get('v');
  else if (['embed', 'shorts', 'live'].includes(first)) id = second;
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}
