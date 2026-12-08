import Link from 'next/link';
import { FaGithub } from 'react-icons/fa6';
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
      </nav>
      {/* Same signature line as the home footer: Built with [Coffee] by [@parodin] */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-slate-400">
        <span>Built with</span>
        <KofiLink />
        <span>by</span>
        <a
          href="https://github.com/parodin"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-400 transition-all cursor-pointer"
        >
          <FaGithub size={12} />
          <span className="font-bold text-xs">@parodin</span>
        </a>
      </div>
      <p className="mt-4">Marabunta Labs 2026 ©</p>
    </footer>
  );
}
