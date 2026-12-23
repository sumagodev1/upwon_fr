// HomePage section order maps every section to one stage of the buyer journey
// (the funnel table in the UX brief):
//
//   AWARENESS  — name the pain, show you understand their world
//                → hero · trust strip · pain-recognition / "what it is"
//   INTEREST   — educate, demonstrate domain depth, build trust
//                → UpWon Universe · module deck · differentiator · video · social proof
//   EVALUATION — proof, help them build the business case
//                → case studies · ROI calculator + vendor comparison + self-eval
//   CONVERSION — remove friction, reduce risk: book demo · call · WhatsApp
//                → handled site-wide (sticky bar, footer CTA, floating actions in
//                  RootLayout) plus the inline demo CTAs every section carries.
//
// Sections intentionally left out of this funnel (awards/testimonials/industry-
// expertise duplicated another section's job; implementation-timeline /
// integrations live at the wrong stage) still render on their dedicated pages.
import { lazy, Suspense } from 'react';
// Above-the-fold sections stay eager — they paint immediately (HeroSection is
// the LCP). Everything below the fold is code-split and mounted off the
// critical path via <Deferred> (idle / first scroll), so the initial bundle
// stays small and the below-fold framer-motion trees don't hydrate on load.
import HeroSection from './sections/HeroSection/HeroSection.jsx';
// Old trust sections — replaced by the combined <TrustSection/> below.
import HeroStatsBand from './sections/HeroStatsBand/HeroStatsBand.jsx';
// import TrustStripText from './sections/TrustStripText/TrustStripText.jsx';
import HomeTrustSection from './sections/HomeTrustSection/HomeTrustSection.jsx';
import WhatIsUpwonIntro from './sections/WhatIsUpwonIntro/WhatIsUpwonIntro.jsx';
import HomeFaqSection from './sections/HomeFaqSection/HomeFaqSection.jsx';
import HomeIntegrationsSection from './sections/HomeIntegrationsSection/HomeIntegrationsSection.jsx';
import ComparisonSection from './sections/ComparisonSection/ComparisonSection.jsx';
import Deferred from '../../components/shared/Deferred/Deferred.jsx';
import Seo, { orgJsonLd, localBusinessJsonLd } from '../../components/shared/Seo/Seo.jsx';

// Lazy chunks, declared in render (= funnel) order.
const ConcentricRings = lazy(() => import('../Industries/sections/ConcentricRings/ConcentricRings.jsx'));
const MarketFragmentationBars = lazy(() => import('../../components/_unused/MarketFragmentationBars.jsx'));
const AiPlatformFinder = lazy(() => import('../../components/_unused/AiPlatformFinder.jsx'));
const HomeIndustriesSection = lazy(() => import('./sections/HomeIndustriesSection/HomeIndustriesSection.jsx'));
const HomeValuesSection = lazy(() => import('./sections/HomeValuesSection/HomeValuesSection.jsx'));
const HomeCtaSection = lazy(() => import('../../components/_unused/HomeCtaSection.jsx'));
const WhoWeAreSection = lazy(() => import('../../components/_unused/WhoWeAreSection.jsx'));
const IndustrySolutionsSection = lazy(() => import('../../components/_unused/IndustrySolutionsSection.jsx'));
const IndustrySelector = lazy(() => import('../../components/_unused/IndustrySelector.jsx'));
const ModuleShowcaseSection = lazy(() => import('../../components/_unused/ModuleShowcaseSection.jsx'));
const WhyUpWonZigzag = lazy(() => import('../../components/_unused/WhyUpWonZigzag.jsx'));
const VideoShowcaseSection = lazy(() => import('../../components/_unused/VideoShowcaseSection.jsx'));
const MetricsSection = lazy(() => import('../../components/_unused/MetricsSection.jsx'));
const HomeOutcomesSection = lazy(() => import('./sections/HomeOutcomesSection/HomeOutcomesSection.jsx'));
const InteractiveToolsSection = lazy(() => import('../../components/shared/InteractiveToolsSection/InteractiveToolsSection.jsx'));
const HomeTestimonialsSection = lazy(() =>
  import('./sections/HomeTestimonialsSection/HomeTestimonialsSection.jsx'),
);
const HomeFinalCtaSection = lazy(() =>
  import('./sections/HomeFinalCtaSection/HomeFinalCtaSection.jsx'),
);

export default function HomePage() {
  return (
    <>
      <Seo
        title="Outdo. Scale. Win. — Enterprise Suite for Food & FMCG"
        description="UpWon is India's enterprise suite for food manufacturers, FMCG companies and franchise networks. Production, distribution, HR and finance on one platform — built for food, live in 30 days."
        canonical="https://upwon.in/"
        jsonLd={[orgJsonLd, localBusinessJsonLd]}
      />

      {/* ===== AWARENESS — name the pain, show you understand their world.
              Above the fold, eager (HeroSection is the LCP). ===== */}
      <HeroSection />              {/* Hero slider — 4 ICP slides */}
      <HomeTrustSection />        {/* Trust — CMS-driven rating + marquee + stats */}
      {/* <HeroStatsBand />           Scale stats — relocated out of the hero */}
      {/* <TrustStripText />          Customer brand strip — plain-text marquee */}

      {/* UPWON Universe — orbit diagram + ring cards, side by side. */}
      {/* <Deferred>
        <Suspense fallback={null}>
          <ConcentricRings />
        </Suspense>
      </Deferred> */}


      {/* Below the fold — code-split + deferred off the critical path. Mounts
          on idle / first scroll, so by the time the visitor reaches these
          they're already rendered. ===== */}


      {/* Chaos-vs-unified draggable comparison. */}
      <ComparisonSection />

      {/* Fragmented market — five category leaders, none do all five. */}
      <Deferred>
        <Suspense fallback={null}>
          <MarketFragmentationBars />
        </Suspense>
      </Deferred>

      {/* Industries video intro — heading + product video, above "Your System". */}
      <Deferred>
        <Suspense fallback={null}>
          <HomeIndustriesSection />
        </Suspense>
      </Deferred>

      {/* AI platform finder — conversational 3-question recommender ("Your System"). */}
      <Deferred>
        <Suspense fallback={null}>
          <AiPlatformFinder />
        </Suspense>
      </Deferred>

      {/* Case studies — "The proof is in the numbers." */}
      {/* <Deferred>
        <Suspense fallback={null}>
          <CaseStudyHighlight />
        </Suspense>
      </Deferred> */}

    

      {/* Industry solutions — "Built for the way your business actually runs." */}
      <Deferred>
        <Suspense fallback={null}>
          <IndustrySolutionsSection />
        </Suspense>
      </Deferred>

      {/* Values & work culture — "Our customers appreciate us." */}
      <Deferred>
        <Suspense fallback={null}>
          <HomeValuesSection />
        </Suspense>
      </Deferred>

        {/* Who we are — Made in India, for the world (world-map artwork). */}
      <Deferred>
        <Suspense fallback={null}>
          <WhoWeAreSection />
        </Suspense>
      </Deferred>



      {/* Platform integrations hub — sits above the FAQ. Eager rather than
          deferred: it is in the prerendered HTML, and the CMS wrapper renders
          the built-in sphere until the published section arrives. */}
      <HomeIntegrationsSection />

      {/* Plain white gap before the dark case-studies section. */}
      <div className="h-14 bg-white md:h-24" />

      {/* Case studies — "The proof is in the numbers." */}
      <Deferred>
        <Suspense fallback={null}>
          <HomeOutcomesSection />
        </Suspense>
      </Deferred>



      {/* Video testimonials — customer stories carousel, above the FAQ. */}
      <Deferred>
        <Suspense fallback={null}>
          <HomeTestimonialsSection />
        </Suspense>
      </Deferred>

      {/* FAQ — buyer questions, directly above the stats band. Eager rather
          than deferred: it is in the prerendered HTML, and the CMS wrapper
          renders the built-in list until the published section arrives. */}
      <HomeFaqSection />

      {/* Report-download CTA — sits below the FAQ, above the footer. */}
      <Deferred>
        <Suspense fallback={null}>
          <HomeFinalCtaSection />
        </Suspense>
      </Deferred>

      {/* Scale stats band — sits directly above the site-wide footer. */}
      {/* <HeroStatsBand /> */}

      {/* Final CTA — sits directly above the site-wide footer. */}
      {/* <Deferred>
        <Suspense fallback={null}>
          <HomeCtaSection />
        </Suspense>
      </Deferred> */}

      {/* ===== CONVERSION — book demo / call / WhatsApp. Rendered site-wide by
              RootLayout (sticky "Book Demo" bar, footer CTA, WhatsApp + Phone
              floating actions) and reinforced by the inline demo CTA each
              section above already carries. ===== */}
    </>
  );
}





// // HomePage section order maps every section to one stage of the buyer journey
// // (the funnel table in the UX brief):
// //
// //   AWARENESS  — name the pain, show you understand their world
// //                → hero · trust strip · pain-recognition / "what it is"
// //   INTEREST   — educate, demonstrate domain depth, build trust
// //                → UpWon Universe · module deck · differentiator · video · social proof
// //   EVALUATION — proof, help them build the business case
// //                → case studies · ROI calculator + vendor comparison + self-eval
// //   CONVERSION — remove friction, reduce risk: book demo · call · WhatsApp
// //                → handled site-wide (sticky bar, footer CTA, floating actions in
// //                  RootLayout) plus the inline demo CTAs every section carries.
// //
// // Sections intentionally left out of this funnel (awards/testimonials/industry-
// // expertise duplicated another section's job; implementation-timeline /
// // integrations live at the wrong stage) still render on their dedicated pages.
// import { lazy, Suspense } from 'react';
// // Above-the-fold sections stay eager — they paint immediately (HeroSection is
// // the LCP). Everything below the fold is code-split and mounted off the
// // critical path via <Deferred> (idle / first scroll), so the initial bundle
// // stays small and the below-fold framer-motion trees don't hydrate on load.
// import HeroSection from './sections/HeroSection/HeroSection.jsx';
// // Old trust sections — replaced by the combined <TrustSection/> below.
// import HeroStatsBand from './sections/HeroStatsBand/HeroStatsBand.jsx';
// // import TrustStripText from './sections/TrustStripText/TrustStripText.jsx';
// import TrustSection from '../../components/shared/TrustSection/TrustSection.jsx';
// import WhatIsUpwonIntro from './sections/WhatIsUpwonIntro/WhatIsUpwonIntro.jsx';
// import IndustryFaq from '../../components/shared/IndustryFaq/IndustryFaq.jsx';
// import { FAQS } from './sections/FaqSection/FaqSection.jsx';
// import PlatformIntegrationsHub from '../../components/shared/PlatformIntegrationsHub/PlatformIntegrationsHub.jsx';
// import ComparisonSection from './sections/ComparisonSection/ComparisonSection.jsx';
// import Deferred from '../../components/shared/Deferred/Deferred.jsx';
// import Seo, { orgJsonLd, localBusinessJsonLd } from '../../components/shared/Seo/Seo.jsx';

// // Lazy chunks, declared in render (= funnel) order.
// const ConcentricRings = lazy(() => import('../Industries/sections/ConcentricRings/ConcentricRings.jsx'));
// const IndustrySelector = lazy(() => import('../../components/_unused/IndustrySelector.jsx'));
// const ModuleShowcaseSection = lazy(() => import('../../components/_unused/ModuleShowcaseSection.jsx'));
// const WhyUpWonZigzag = lazy(() => import('../../components/_unused/WhyUpWonZigzag.jsx'));
// const VideoShowcaseSection = lazy(() => import('../../components/_unused/VideoShowcaseSection.jsx'));
// const MetricsSection = lazy(() => import('../../components/_unused/MetricsSection.jsx'));
// const CaseStudyHighlight = lazy(() => import('../../components/_unused/CaseStudyHighlight.jsx'));
// const InteractiveToolsSection = lazy(() => import('../../components/shared/InteractiveToolsSection/InteractiveToolsSection.jsx'));

// export default function HomePage() {
//   return (
//     <>
//       <Seo
//         title="Outdo. Scale. Win. — Enterprise Suite for Food & FMCG"
//         description="UpWon is India's enterprise suite for food manufacturers, FMCG companies and franchise networks. Production, distribution, HR and finance on one platform — built for food, live in 30 days."
//         canonical="https://upwon.in/"
//         jsonLd={[orgJsonLd, localBusinessJsonLd]}
//       />

//       {/* ===== AWARENESS — name the pain, show you understand their world.
//               Above the fold, eager (HeroSection is the LCP). ===== */}
//       <HeroSection />              {/* Hero slider — 4 ICP slides */}
//       {/* <HeroStatsBand />           Scale stats — relocated out of the hero */}
//       {/* <TrustStripText />          Customer brand strip — plain-text marquee */}
//       {/* <TrustSection />            Combined trust — rating + brands + stats */}
//       <WhatIsUpwonIntro />        {/* Pain Recognition + "what UpWon is" */}

//       {/* Below the fold — code-split + deferred off the critical path. Mounts
//           on idle / first scroll, so by the time the visitor reaches these
//           they're already rendered. ===== */}
//       <Deferred>
//         <Suspense fallback={null}>
//           {/* ===== INTEREST — educate, demonstrate domain depth, build trust ===== */}
//           <ConcentricRings />        {/* UpWon Universe — deepest in food */}
//           <IndustrySelector />       {/* Industry selector — relevance engine */}
//           <ModuleShowcaseSection />  {/* Module-level deep dive — educate */}
//           <WhyUpWonZigzag />         {/* Differentiator — why not SAP / Tally */}
//           <VideoShowcaseSection />   {/* Watch video — product tour + customer stories */}
//           {/* <MetricsSection />         Social proof — counters + logos + rating */}

//           {/* ===== EVALUATION — proof, build the business case ===== */}
//           <CaseStudyHighlight />     {/* Case studies — the proof in numbers */}
//           <InteractiveToolsSection />
//         </Suspense>
//       </Deferred>

//       {/* Chaos-vs-unified draggable comparison. */}
//       <ComparisonSection />

//       {/* Platform integrations hub — sits above the FAQ. */}
//       <PlatformIntegrationsHub />

//       {/* FAQ — buyer questions, directly above the stats band. */}
//       <IndustryFaq
//         faqs={FAQS}
//         eyebrow="UpWon · Questions Before You Commit"
//         title={
//           <>
//             The questions buyers ask us about this{' '}
//             <span className="gradient-text-orange">platform.</span>
//           </>
//         }
//       />

//       {/* Scale stats band — sits directly above the site-wide footer. */}
//       <HeroStatsBand />

//       {/* ===== CONVERSION — book demo / call / WhatsApp. Rendered site-wide by
//               RootLayout (sticky "Book Demo" bar, footer CTA, WhatsApp + Phone
//               floating actions) and reinforced by the inline demo CTA each
//               section above already carries. ===== */}
//     </>
//   );
// }
