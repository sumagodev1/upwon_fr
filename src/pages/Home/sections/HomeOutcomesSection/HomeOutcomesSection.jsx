import { useEffect, useState } from 'react';
import CaseStudyHighlight from '../../../../components/_unused/CaseStudyHighlight.jsx';
import HeadingLines from '../../../../components/shared/HeadingLines/HeadingLines.jsx';
import { fetchOutcomesSection } from '../../../../lib/homePage.js';

/**
 * The home page's "Real Outcomes · Real Businesses" section, wired to the CMS.
 *
 * Until the published section arrives - or when there is none - the component
 * renders the copy and cards the site ships with.
 */
export default function HomeOutcomesSection() {
  const [section, setSection] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchOutcomesSection().then((published) => {
      if (!cancelled && published) setSection(published);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!section) return <CaseStudyHighlight />;

  return (
    <CaseStudyHighlight
      eyebrow={section.eyebrow}
      title={<HeadingLines lines={section.headingLines} />}
      description={section.subtext}
      cards={section.cards}
    />
  );
}
