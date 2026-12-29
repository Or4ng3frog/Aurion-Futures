/* ==========================================================================
   AURION FUTURE — homepage.
   Editorial "independent review magazine" layout on paper. Server component
   composing self-contained sections from app/components/home.
   Tool data (incl. affiliate links) stays the single source in app/lib/tools.ts
   ========================================================================== */
import Shell from './components/Shell';
import Hero from './components/home/Hero';
import LogoStrip from './components/home/LogoStrip';
import StackSection from './components/home/StackSection';
import WorkflowSection from './components/home/WorkflowSection';
import HowWePick from './components/home/HowWePick';
import JournalSection from './components/home/JournalSection';
import FinalCta from './components/home/FinalCta';
import NewsletterSignup from './components/NewsletterSignup';
import { newsletterReady } from './lib/newsletter';

export default function Home() {
  return (
    <Shell>
      <Hero />
      <LogoStrip />
      <StackSection />
      <HowWePick />
      <WorkflowSection />
      <JournalSection />
      {newsletterReady && <NewsletterSignup />}
      <FinalCta />
    </Shell>
  );
}
