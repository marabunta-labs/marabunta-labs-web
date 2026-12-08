import Link from 'next/link';
import { FaXTwitter, FaGithub } from 'react-icons/fa6';
import CookieSettingsButton from './CookieSettingsButton';
import KofiLink from './KofiLink';

export interface FooterLabels {
  buildWith: string;
  kofi: string;
  kofiTooltip: string;
  copyright: string;
  projects: string;
  privacy: string;
  terms: string;
  manageCookies: string;
  contact: string;
}

const socialLinks = [
  { href: 'https://x.com/marabunta_labs', label: 'X (Twitter)', icon: <FaXTwitter size={18} /> },
  { href: 'https://github.com/marabunta-labs', label: 'GitHub', icon: <FaGithub size={18} /> },
];

// Site footer, shared by the home page and the inner pages: signature on the left, legal links in the centre, social on the right.
export default function MainFooter({ labels }: { labels: FooterLabels }) {
  const legal = 'text-slate-500 hover:text-slate-300 transition-colors';
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Left: signature and copyright */}
        <div className="flex flex-col items-center md:items-start gap-2 order-2 md:order-1">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 text-sm text-slate-400 font-mono">
            <span>{labels.buildWith}</span>
            <KofiLink text={labels.kofi} title={labels.kofiTooltip} />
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
          <div className="text-sm text-slate-400 font-mono">{labels.copyright}</div>
        </div>

        {/* Centre: legal */}
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400 font-medium order-1 md:order-2">
          <Link href="/projects" className={legal}>{labels.projects}</Link>
          <Link href="/privacy" className={legal}>{labels.privacy}</Link>
          <Link href="/terms" className={legal}>{labels.terms}</Link>
          <CookieSettingsButton className={legal}>{labels.manageCookies}</CookieSettingsButton>
          <a href="mailto:rodolerio@gmail.com" className={legal}>{labels.contact}</a>
        </nav>

        {/* Right: social */}
        <div className="flex justify-center md:justify-end gap-3 order-3">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-900 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all border border-slate-800 hover:border-slate-700"
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
