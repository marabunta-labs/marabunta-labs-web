import MainFooter from './MainFooter';
// Footer for the server-rendered inner pages: the same footer as the home page, in English.
export default function SiteFooter() {
  return (
    <MainFooter
      labels={{
        buildWith: 'Built with',
        kofi: 'Coffee',
        kofiTooltip: 'Buy me a Ko-fi',
        copyright: 'Marabunta Labs 2026 ©',
        projects: 'Projects',
        privacy: 'Privacy',
        terms: 'Terms',
        manageCookies: 'Manage cookies',
        contact: 'Contact',
      }}
    />
  );
}
