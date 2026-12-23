// The site-wide contact numbers, read from the Upwon admin API: the floating
// WhatsApp and Call buttons, and the toll-free number in the navbar.
//
// The same rules as lib/socialMediaLinks.js: never run during the prerender,
// never throw, and keep the built-in numbers (data/company.js) whenever the API
// is missing or answers with something unusable.
//
// Several components on one page need these numbers, so the request is made once
// per visit and shared.

import { useEffect, useState } from 'react';
import { COMPANY } from '../data/company.js';

const BASE =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE_URL) ||
  '';

const BUILT_IN = {
  whatsapp: COMPANY.contact.whatsapp,
  call: COMPANY.contact.tollFree,
  tollFree: { number: COMPANY.contact.tollFree, label: COMPANY.contact.tollFreeLabel },
};

let loaded = null;
let pending = null;

const digitsOf = (value) => value.replace(/\D/g, '');

/** Null means switched off in the admin; anything unusable keeps the fallback. */
function readNumber(value, fallback) {
  if (value === null) return null;
  const digits = typeof value === 'string' ? digitsOf(value).length : 0;
  return digits >= 8 && digits <= 15 ? value.trim() : fallback;
}

function readTollFree(value) {
  if (value === null) return null;
  const number = readNumber(value?.number, null);
  if (!number) return BUILT_IN.tollFree;
  const label = typeof value.label === 'string' ? value.label.trim() : '';
  return { number, label: label || BUILT_IN.tollFree.label };
}

async function load() {
  try {
    const res = await fetch(`${BASE}/public/social-media-links/contact-numbers`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return BUILT_IN;
    const body = await res.json();
    if (!body || body.success !== true || !body.data) return BUILT_IN;
    const { whatsapp, call, tollFree } = body.data;
    return {
      whatsapp: readNumber(whatsapp, BUILT_IN.whatsapp),
      call: readNumber(call, BUILT_IN.call),
      tollFree: readTollFree(tollFree),
    };
  } catch {
    return BUILT_IN;
  }
}

/**
 * The numbers to show. Each is null when it is switched off in the admin.
 *
 * @returns {{whatsapp: string | null, call: string | null,
 *   tollFree: {number: string, label: string} | null}}
 */
export function useContactNumbers() {
  const [numbers, setNumbers] = useState(loaded ?? BUILT_IN);

  useEffect(() => {
    if (!BASE) return undefined;
    let active = true;
    pending ??= load().then((result) => {
      loaded = result;
      return result;
    });
    pending.then((result) => {
      if (active) setNumbers(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return numbers;
}

/** tel: wants the digits the phone dials, and a leading + when there is one. */
export const telHref = (number) =>
  `tel:${number.trim().startsWith('+') ? '+' : ''}${digitsOf(number)}`;

export const whatsappHref = (number, message = '') =>
  `https://wa.me/${digitsOf(number)}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/** What the general-purpose WhatsApp buttons open the chat with. */
export const WHATSAPP_MESSAGE = "Hi UpWon, I'd like to know more";
