import { m as motion, useReducedMotion } from 'framer-motion';
import {
  BadgePercent,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Database,
  Link2,
  Network,
  PackageCheck,
  Route,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  Truck,
  Warehouse,
} from 'lucide-react';
import Container from '../Container/Container.jsx';
import Eyebrow from '../Eyebrow/Eyebrow.jsx';
import HeadingLines from '../HeadingLines/HeadingLines.jsx';

/*
  "One Connected System" (SFA-DMS) — one order's journey from the field to
  finance, beside a card for each capability.

  It shows what UpWon does and nothing else: no other company is named, scored
  or alluded to. The heading and the cards come from the CMS when a section is
  passed; the journey is part of the design.
*/

const EASE = [0.22, 1, 0.3, 1];
const VIEWPORT = { once: true, margin: '-60px' };

const EYEBROW = 'One Connected System';
const HEADING_LINES = [
  [{ text: 'Everything Your Field Team Needs.', accent: false }],
  [{ text: 'In One Connected System.', accent: true }],
];
const SUBTEXT =
  'From the first retailer order to the final distributor claim, every step runs on the same data as your ERP. Nothing to re-type, export or reconcile.';

const CAPABILITIES = [
  'Shares one data model with your ERP',
  'Food & FMCG batch, expiry & FEFO built in',
  'GT + MT distribution (India model)',
  'Secondary sales — no exports, no reconciliation',
  'Distributor claims & scheme settlement',
  'Mobile-first field app (works offline)',
  'Route / beat planning & optimization',
  'Retailer e-ordering app',
  'Van sales / direct store delivery',
  'AI / demand forecasting',
  'One connected system, field to finance',
];

const JOURNEY = [
  { Icon: Smartphone, title: 'Field rep', detail: 'Takes the order in the app, even offline' },
  { Icon: Store, title: 'Distributor', detail: 'Schemes and claims settle on the same record' },
  { Icon: Warehouse, title: 'Warehouse', detail: 'Stock is picked by batch and expiry, FEFO first' },
  { Icon: BookOpenCheck, title: 'Finance', detail: 'The same entry reaches the books, not a copy' },
];

/*
  Cards are authored as one line of text, so the icon is chosen from the words.
  The first match wins, which is why the specific terms come before the broad
  ones: "Van sales" is a truck, not a sales chart.
*/
const ICONS = [
  [/connected|finance/i, Link2],
  [/data model|\berp\b/i, Database],
  [/batch|expiry|fefo|stock/i, PackageCheck],
  [/claim|scheme|discount/i, BadgePercent],
  [/\bvan\b|delivery|dispatch/i, Truck],
  [/\bai\b|forecast/i, Brain],
  [/offline|mobile/i, Smartphone],
  [/route|beat/i, Route],
  [/retailer|order/i, ShoppingCart],
  [/distribut/i, Network],
  [/sales/i, TrendingUp],
];

const iconFor = (text) => ICONS.find(([pattern]) => pattern.test(text))?.[1] ?? CheckCircle2;

/** "Title — detail" and "Title (detail)" become a card's two lines. */
function splitCapability(text) {
  const match = text.match(/^(.+?)\s+[—–-]\s+(.+)$/) ?? text.match(/^(.+?)\s*\(([^()]+)\)$/);
  if (!match) return { title: text, detail: null };
  const [, title, detail] = match;
  return { title, detail: detail.charAt(0).toUpperCase() + detail.slice(1) };
}

export default function ConnectedCapabilities({ section = null }) {
  const reduceMotion = useReducedMotion();
  const eyebrow = section ? section.eyebrow : EYEBROW;
  const headingLines = section ? section.headingLines : HEADING_LINES;
  const subtext = section ? section.subtext : SUBTEXT;
  const capabilities = section ? section.capabilities : CAPABILITIES;

  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: { duration: 0.55, delay: reduceMotion ? 0 : delay, ease: EASE },
  });

  return (
    <section className="relative overflow-hidden bg-[#f5f6fa] py-16 md:py-24">
      <Container>
        <motion.div {...rise()} className="mx-auto max-w-3xl text-center">
          {eyebrow && <Eyebrow className="justify-center">{eyebrow}</Eyebrow>}
          <h2 className="mt-3 h-display text-[28px] leading-[1.1] tracking-tight text-navy-950 sm:text-[32px] lg:text-[36.8px]">
            <HeadingLines lines={headingLines} />
          </h2>
          {subtext && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-navy-600">
              {subtext}
            </p>
          )}
        </motion.div>

        <div className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          {/* ---------- One order's journey ---------- */}
          <motion.div
            {...rise()}
            className="relative flex flex-col overflow-hidden rounded-3xl bg-navy-950 p-6 text-white shadow-enterprise sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-500/25 blur-3xl"
            />
            <h3 className="relative h-display text-[22px] font-bold leading-tight tracking-tight">
              One order, entered once
            </h3>
            <p className="relative mt-2 text-[14px] leading-relaxed text-white/70">
              Follow it from the shop counter to your accounts.
            </p>

            <ol className="relative mt-8 flex flex-1 flex-col justify-between gap-7">
              {/* The line runs behind the icons, so the steps read as one thread */}
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-gradient-to-b from-orange-500 to-orange-500/40"
              />
              {JOURNEY.map(({ Icon, title, detail }) => (
                <li key={title} className="relative flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-500 shadow-[0_8px_20px_rgba(232,90,42,0.35)]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold">{title}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-white/70">
                      {detail}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* ---------- Capabilities ---------- */}
          <ul className="grid content-stretch gap-3 sm:grid-cols-2">
            {capabilities.map((text, index) => {
              const Icon = iconFor(text);
              const { title, detail } = splitCapability(text);
              return (
                <motion.li
                  key={text}
                  {...rise((index % 6) * 0.05)}
                  // An odd last card fills its row rather than leaving a hole.
                  className="flex min-w-0 items-center gap-4 rounded-2xl border border-cream-300 bg-white p-4 transition-shadow duration-300 hover:shadow-enterprise sm:last:odd:col-span-2"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-600">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 break-words">
                    <span className="block text-[14.5px] font-semibold leading-snug text-navy-950">
                      {title}
                    </span>
                    {detail && (
                      <span className="mt-0.5 block text-[13px] leading-snug text-navy-600">
                        {detail}
                      </span>
                    )}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
