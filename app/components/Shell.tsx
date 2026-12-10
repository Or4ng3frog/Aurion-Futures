/* ==========================================================================
   AURION FUTURE — shared editorial page shell.
   Wraps every page (home, reviews, journal, legal, contact) in the same
   paper frame: disclosure bar + masthead header, content, ink footer.
   ========================================================================== */
import SiteHeader from './home/SiteHeader';
import SiteFooter from './home/SiteFooter';

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-grain flex min-h-screen flex-col overflow-x-clip bg-paper text-ink antialiased">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
