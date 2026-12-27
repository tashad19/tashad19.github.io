import Link from 'next/link';
import { ThemeSwitcher } from '@/app/components/ThemeSwitcher';

export function SiteNav() {
  return (
    <nav id="top" className="site-nav" aria-label="Main">
      <Link href="/" aria-label="Tashadur Rahman, home" className="mr-auto">
        <svg className="signature" aria-hidden="true" width="67" height="44"         viewBox="6 4 78 52" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
                  <path pathLength="1" d="M26.2 33.8C22.5 34 20 33.5 20.8 30.5 22.5 25.5 33 17.5 45 12 54 8.2 64 6.2 69 9.5 72.5 12.5 69.5 20 62 27.5 56 33 50 36 44 39 34 44 18 50 10 52.5 9 52.8 8.5 52 11 49.5 17 43 28 38 37 37.8 42 37.8 47 40.5 52 45 57 49.5 62 53.5 69 53 74 52.5 78 51 81 49.5" />
                  <path pathLength="1" d="M33.5 31.8 53.5 26.8M44.3 31 40.8 55" />
        </svg>
      </Link>
      <Link href="/#work">Work</Link>
      <Link href="/#projects" className="hidden sm:block">Projects</Link>
      <Link href="/#expertise" className="hidden sm:block">Expertise</Link>
      <Link href="/blog/" className="inline-flex items-center gap-1">
        Blog <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9" /></svg>
      </Link>
      <Link href="/cv/" className="inline-flex items-center gap-1">
        CV <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9" /></svg>
      </Link>
      <span className="h-4 w-px bg-line" />
      <ThemeSwitcher />
    </nav>
  );
}
