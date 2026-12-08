import Link from 'next/link';
import CookieSettingsButton from './CookieSettingsButton';
import KofiLink from './KofiLink';

// Footer for the server-rendered inner pages (the home page has its own bilingual footer).
export default function SiteFooter() {
  const link = 'text-slate-500 hover:text-slate-300 transition-colors';
  return (
    <footer className="border-t border-slate-800 mt-16 pt-8 text-sm text-slate-500 font-mono">
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/" className={link}>Home</Link>
        <Link href="/projects" className={link}>Projects</Link>
        <Link href="/privacy" className={link}>Privacy</Link>
        <Link href="/terms" className={link}>Terms</Link>
        <CookieSettingsButton className={link} />
        <KofiLink className={`${link} focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400`} />
      </nav>
      <p className="mt-4">Marabunta Labs 2026 ©</p>
    </footer>
  );
}
