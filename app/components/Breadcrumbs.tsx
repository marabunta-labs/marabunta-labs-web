import Link from 'next/link';
import { SITE_URL } from '../projects/data';

export interface Crumb {
  name: string;
  /** Path starting with "/"; the last crumb is the current page. */
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  };
}

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-mono text-slate-500 mb-8">
      <ol className="flex flex-wrap items-center gap-2">
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="hover:text-indigo-400 transition-colors">{c.name}</Link>
            ) : (
              <span aria-current="page" className="text-slate-300">{c.name}</span>
            )}
            {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
