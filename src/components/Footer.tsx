const COLUMNS = [
  {
    title: 'Industries',
    links: [
      { label: 'Tier 1 Automotive', path: 'tier-one/' },
      { label: 'Food, Beverage & CPG', path: 'cpg/' },
      { label: 'Hospitals & Health Systems', path: 'hospitals/' },
      { label: 'Pharmaceutical Supply', path: 'pharma/' },
      { label: 'Billboards & Location', path: 'location-intelligence/' },
      { label: 'Investment Firms', path: 'investment-firms/' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Procurement & Shortages', path: 'procurement/' },
      { label: 'Tariffs & USMCA', path: 'tariffs/' },
      { label: 'Scenario Studio', path: 'scenarios/' },
      { label: 'Integrations', path: 'integrations/' },
      { label: 'Security & Trust', path: 'security-trust/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Ceres', path: 'about/' },
      { label: 'Case Studies', path: 'case-studies/' },
      { label: 'Pilots & Pricing', path: 'pilots/' },
      { label: 'Book a Demo', path: 'book-a-demo/' },
      { label: 'Login', href: 'https://nxt.cerestech.co' },
    ],
  },
];

const LINKEDIN_URL = 'https://www.linkedin.com/company/ceres-technology/posts/?feedView=all';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const baseUrl = import.meta.env.BASE_URL;
  const withBase = (path: string) => `${baseUrl.replace(/\/?$/, '/')}${path}`;

  const linkClass = 'font-body text-[0.9375rem] text-secondary transition-colors hover:text-white';

  return (
    <footer className="border-t border-outline-variant/30 bg-[#011E24] px-6 pb-10 pt-16 lg:px-12 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 flex flex-col items-start gap-5 md:col-span-4 lg:col-span-5">
            <img alt="Ceres Technology" className="h-10 w-auto" width="179" height="70" decoding="async" src={`${baseUrl}images/logo.png`} />
            <p className="max-w-xs text-[0.9375rem] text-secondary">
              Configurable operations and planning platform for manufacturing, supply chain, trade, and physical operations.
            </p>
            <a className={`${linkClass} group inline-flex min-h-[2.75rem] items-center gap-3`} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <span className="flex h-9 w-9 items-center justify-center bg-surface-container-high transition-colors group-hover:bg-primary-container">
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </span>
              LinkedIn Connect
            </a>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="max-md:first-of-type:row-span-2 lg:col-span-2 lg:first-of-type:col-span-3">
              <h2 className="section-label !mb-4 !text-outline">{column.title}</h2>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a className={`${linkClass} inline-flex min-h-[2.75rem] items-center py-1.5 leading-snug lg:min-h-[2.25rem]`} href={'href' in link ? link.href : withBase(link.path)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 border-t border-outline-variant/30 pt-6">
          <p className="max-w-none text-xs text-outline">© {currentYear} Ceres Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
