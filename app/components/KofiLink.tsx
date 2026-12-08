"use client";

// Ko-fi tip link for the inner pages. Sends a GA4 event only if gtag is loaded (i.e. with consent).
export default function KofiLink({ className }: { className?: string }) {
  return (
    <a
      href="https://ko-fi.com/marabunta"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title="Support this project with a tip on Ko-fi"
      aria-label="Support this project with a tip on Ko-fi"
      onClick={() => {
        if (typeof window.gtag === 'function') window.gtag('event', 'kofi_click', { project: 'marabunta-labs-web', link_url: 'https://ko-fi.com/marabunta' });
      }}
    >
      ☕ Buy me a coffee
    </a>
  );
}
