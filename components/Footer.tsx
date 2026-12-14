import Link from 'next/link';
import { footerNav } from '@/lib/site';
import { serviceAreas } from '@/lib/service-areas';
import EmailSignup from '@/components/EmailSignup';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-dark">
      <div className="container-content grid gap-10 py-14 md:grid-cols-2 md:py-16 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <span className="font-display text-2xl font-medium text-ink">
            jessie<span className="text-terracotta">.life</span>
          </span>
          <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">
            Science. Strategy. Freedom.
          </p>
          <p className="mt-5 max-w-xs font-body text-sm text-ink/70">
            Empowering women in midlife with the data, strategy, and support to feel like
            themselves again, and build a life they love.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <h3 className="eyebrow mb-4">Navigation</h3>
          <ul className="space-y-2.5">
            {footerNav.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`font-body text-sm text-ink/80 transition-colors hover:text-terracotta${item.href === '/contact' ? ' inline-flex min-h-11 min-w-11 items-center' : ''}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2">
            <a
              href="https://www.facebook.com/Jessiedotlife"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex h-11 w-11 items-center justify-center text-ink/80 transition-colors hover:text-terracotta"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4A26 26 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v8h4Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/jessie_dotlife/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center text-ink/80 transition-colors hover:text-terracotta"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/jessie-faber-09397649/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center text-ink/80 transition-colors hover:text-terracotta"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <circle cx="5" cy="5" r="2" />
                <path d="M3 9h4v12H3V9Zm7 0h4v1.6c.8-1.2 1.8-1.9 3.4-1.9 3 0 3.6 2 3.6 4.6V21h-4v-6.8c0-1.6-.3-2.6-1.5-2.6-1.3 0-1.5 1.2-1.5 2.6V21h-4V9Z" />
              </svg>
            </a>
          </div>
        </nav>

        {/* More */}
        <nav aria-label="Footer more">
          <h3 className="eyebrow mb-4">More</h3>
          <ul className="space-y-2.5">
            {footerNav.more.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-body text-sm text-ink/80 transition-colors hover:text-terracotta">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {serviceAreas.length > 0 && (
            <div className="mt-8">
              <h3 className="eyebrow mb-4">Service areas</h3>
              <ul className="space-y-2.5">
                {serviceAreas.map((area) => (
                  <li key={area.path}>
                    <Link href={area.path} className="font-body text-sm text-ink/80 transition-colors hover:text-terracotta">
                      {area.footerLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        {/* Resource Lab opt-in */}
        <div className="text-center md:text-left lg:text-center">
          <h3 className="eyebrow mb-2">Get access to the Resource Lab</h3>
          <p className="mb-4 font-body text-sm text-ink/70">
            Practical resources, explanations, and education for women in midlife.
          </p>
          <div className="mx-auto max-w-sm">
            <EmailSignup source="footer" buttonLabel="Get Free Access" layout="stack" />
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="container-content flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink/50 md:flex-row">
          <p>© 2026 Jessie.life. All rights reserved.</p>
          <p className="max-w-xl text-center md:text-right">
            Educational and health-strategy services only. Not medical diagnosis, treatment, or
            prescribing. Consult your licensed clinician.
          </p>
        </div>
      </div>
    </footer>
  );
}
