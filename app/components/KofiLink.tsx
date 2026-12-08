"use client";

import { SiKofi } from "react-icons/si";

// Ko-fi pill of the footer. Sends a GA4 event only if gtag is loaded (i.e. with consent).
export default function KofiLink({ text = 'Coffee', title = 'Buy me a Ko-fi' }: { text?: string; title?: string }) {
  return (
    <a
      href="https://ko-fi.com/marabunta"
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      onClick={() => {
        if (typeof window.gtag === 'function') window.gtag('event', 'kofi_click', { project: 'marabunta-labs-web', link_url: 'https://ko-fi.com/marabunta' });
      }}
      className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400 transition-all cursor-pointer"
    >
      <SiKofi className="group-hover:animate-bounce-short" size={12} />
      <span className="font-bold text-xs">{text}</span>
    </a>
  );
}
