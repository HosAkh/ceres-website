import { useEffect, useRef, useState } from 'react';

interface Props {
  currentPath?: string;
}

const PLATFORM_LINKS = [
  { label: 'Procurement & Shortages', detail: 'Stock netting, PO pull-ins, supplier briefs', path: 'procurement/' },
  { label: 'Tariffs & USMCA', detail: 'BOM origin rules and four-state duty refunds', path: 'tariffs/' },
  { label: 'Scenario Studio & Climate', detail: 'Crop health, waterways, and macro shocks', path: 'scenarios/' },
  { label: 'Integrations & Data', detail: 'ERP, EDI, GIS, market feeds, and file drops', path: 'integrations/' },
  { label: 'Security & Trust', detail: 'Private DB per client, HIPAA-ready, zero shared AI', path: 'security-trust/' },
];

const INDUSTRY_LINKS = [
  { label: 'Tier 1 Automotive', detail: 'OEM EDI waterfalls, shortages, and USMCA BOMs', path: 'tier-one/' },
  { label: 'Food, Beverage & CPG', detail: 'Crop stress, river and port risk, COGS scenarios', path: 'cpg/' },
  { label: 'Hospitals & Health Systems', detail: 'IV fluids, injectables, and formulary backorders', path: 'hospitals/' },
  { label: 'Pharmaceutical Supply', detail: 'API bottlenecks, fill-finish delays, cold-chain', path: 'pharma/' },
  { label: 'Out-of-Home & Location', detail: 'Parcel GIS, traffic, vacancy heatmaps, leasing', path: 'location-intelligence/' },
  { label: 'Investment Firms', detail: 'Diligence, portfolio exposure, policy shocks', path: 'investment-firms/' },
];

const SITE_LINKS = [
  { label: 'Case Studies', path: 'case-studies/' },
  { label: 'Pilots & Pricing', path: 'pilots/' },
  { label: 'Company', path: 'about/' },
];

const LOGIN_URL = 'https://nxt.cerestech.co';

type DropdownKey = 'platform' | 'industries' | null;

export default function Navigation({ currentPath = '' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const industriesRef = useRef<HTMLDivElement>(null);
  const platformButtonRef = useRef<HTMLButtonElement>(null);
  const industriesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef<DropdownKey>(null);

  const baseUrl = import.meta.env.BASE_URL;
  const withBase = (path: string) => `${baseUrl.replace(/\/?$/, '/')}${path.replace(/^\/+/, '')}`;
  const isActive = (path: string) => currentPath.includes(path.replace(/\/$/, ''));
  const onPlatformPage = PLATFORM_LINKS.some(({ path }) => isActive(path));
  const onIndustryPage = INDUSTRY_LINKS.some(({ path }) => isActive(path));

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const prev = openMenu;
      setOpenMenu(null);
      if (prev === 'platform') platformButtonRef.current?.focus();
      if (prev === 'industries') industriesButtonRef.current?.focus();
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!platformRef.current?.contains(target) && !industriesRef.current?.contains(target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [openMenu]);

  useEffect(() => {
    const background = document.querySelectorAll<HTMLElement>('main, footer');
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    background.forEach((element) => {
      element.inert = menuOpen;
    });
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onWiden = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onWiden);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onWiden);
      document.body.style.overflow = '';
      background.forEach((element) => {
        element.inert = false;
      });
    };
  }, [menuOpen]);

  const openOnHover = (key: Exclude<DropdownKey, null>) => {
    if (openMenu === key) return;
    openedByHover.current = key;
    setOpenMenu(key);
  };
  const closeDropdown = () => {
    openedByHover.current = null;
    setOpenMenu(null);
  };
  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    if (openMenu === key && openedByHover.current === key) {
      openedByHover.current = null;
      return;
    }
    openedByHover.current = null;
    setOpenMenu((curr) => (curr === key ? null : key));
  };

  const linkBase = 'font-body text-[0.9375rem] font-medium transition-colors';
  const currentUnderline = 'underline decoration-2 underline-offset-8';
  const linkClass = (active: boolean, underline = true) =>
    `${linkBase} ${active ? `text-primary ${underline ? currentUnderline : ''}` : 'text-secondary hover:text-white'}`;
  const headerItem = '-mx-2 flex h-16 items-center px-2 focus-visible:[outline-offset:-4px]';
  const mobileLinkClass = (active: boolean) =>
    `flex min-h-[3rem] items-center border-b border-outline-variant/30 font-body text-lg ${
      active ? `text-primary ${currentUnderline}` : 'text-on-surface hover:text-white'
    }`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface-container-high focus:px-4 focus:py-2 focus:text-on-surface"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="fixed left-0 top-0 z-50 h-16 w-full border-b border-outline-variant/30 bg-surface-container-lowest/95 px-6 backdrop-blur lg:px-12"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6">
          <a href={baseUrl} className={`${headerItem} shrink-0`} aria-label="Ceres Technology home">
            <img alt="Ceres Technology" className="h-9 w-auto" width="179" height="70" src={`${baseUrl}images/logo.png`} />
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {/* Platform dropdown */}
            <div
              ref={platformRef}
              className="relative"
              onMouseEnter={() => openOnHover('platform')}
              onMouseLeave={() => {
                if (!platformRef.current?.querySelector(':focus-visible')) closeDropdown();
              }}
              onFocusOut={(event) => {
                const next = event.relatedTarget as Node | null;
                if (next && !platformRef.current?.contains(next)) closeDropdown();
              }}
            >
              <button
                ref={platformButtonRef}
                type="button"
                className={`${linkClass(onPlatformPage, false)} ${headerItem} gap-1`}
                aria-expanded={openMenu === 'platform'}
                aria-controls="platform-menu"
                onClick={() => toggleDropdown('platform')}
              >
                <span className={onPlatformPage ? currentUnderline : ''}>Platform</span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-[1.125rem] transition-transform ${openMenu === 'platform' ? 'rotate-180' : ''}`}
                >
                  expand_more
                </span>
              </button>
              <div
                id="platform-menu"
                className={`absolute left-0 top-full w-80 rounded-sm border border-on-surface/10 bg-surface-container-high py-2 shadow-[0_16px_40px_rgba(0,0,0,0.55)] ${
                  openMenu === 'platform' ? 'block' : 'hidden'
                }`}
              >
                {PLATFORM_LINKS.map(({ label, detail, path }) => (
                  <a
                    key={path}
                    href={withBase(path)}
                    aria-current={isActive(path) ? 'page' : undefined}
                    className="block px-4 py-2.5 transition-colors hover:bg-surface-bright focus-visible:[outline-offset:-2px]"
                  >
                    <span className={`block text-[0.9375rem] font-medium ${isActive(path) ? 'text-primary' : 'text-on-surface'}`}>
                      {label}
                    </span>
                    <span className="mt-0.5 block text-xs text-outline">{detail}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Industries dropdown */}
            <div
              ref={industriesRef}
              className="relative"
              onMouseEnter={() => openOnHover('industries')}
              onMouseLeave={() => {
                if (!industriesRef.current?.querySelector(':focus-visible')) closeDropdown();
              }}
              onFocusOut={(event) => {
                const next = event.relatedTarget as Node | null;
                if (next && !industriesRef.current?.contains(next)) closeDropdown();
              }}
            >
              <button
                ref={industriesButtonRef}
                type="button"
                className={`${linkClass(onIndustryPage, false)} ${headerItem} gap-1`}
                aria-expanded={openMenu === 'industries'}
                aria-controls="industries-menu"
                onClick={() => toggleDropdown('industries')}
              >
                <span className={onIndustryPage ? currentUnderline : ''}>Industries</span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-[1.125rem] transition-transform ${openMenu === 'industries' ? 'rotate-180' : ''}`}
                >
                  expand_more
                </span>
              </button>
              <div
                id="industries-menu"
                className={`absolute left-0 top-full w-[34rem] rounded-sm border border-on-surface/10 bg-surface-container-high p-2 shadow-[0_16px_40px_rgba(0,0,0,0.55)] ${
                  openMenu === 'industries' ? 'grid grid-cols-2 gap-1' : 'hidden'
                }`}
              >
                {INDUSTRY_LINKS.map(({ label, detail, path }) => (
                  <a
                    key={path}
                    href={withBase(path)}
                    aria-current={isActive(path) ? 'page' : undefined}
                    className="block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-surface-bright focus-visible:[outline-offset:-2px]"
                  >
                    <span className={`block text-[0.9375rem] font-medium ${isActive(path) ? 'text-primary' : 'text-on-surface'}`}>
                      {label}
                    </span>
                    <span className="mt-0.5 block text-xs text-outline">{detail}</span>
                  </a>
                ))}
              </div>
            </div>

            {SITE_LINKS.map(({ label, path }) => (
              <a
                key={path}
                href={withBase(path)}
                aria-current={isActive(path) ? 'page' : undefined}
                className={`${linkClass(isActive(path))} ${headerItem}`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-5">
            <a href={LOGIN_URL} className={`${linkClass(false)} ${headerItem} !hidden lg:!flex`}>
              Login
            </a>
            <a
              href={withBase('book-a-demo/')}
              className={`btn-primary !min-h-[2.5rem] !px-4 !py-2 !text-[0.9375rem] ${
                menuOpen ? '!hidden lg:!inline-flex' : '!hidden min-[360px]:!inline-flex'
              }`}
            >
              Request Demo
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block h-0.5 w-6 bg-on-surface transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-on-surface transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-on-surface transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Phone and tablet menu */}
      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto bg-surface-container-lowest pt-16 lg:hidden">
          <div className="flex flex-col px-6 pb-10 pt-6">
            <p className="section-label">Platform</p>
            {PLATFORM_LINKS.map(({ label, path }) => (
              <a key={path} href={withBase(path)} aria-current={isActive(path) ? 'page' : undefined} className={mobileLinkClass(isActive(path))} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <p className="section-label mt-8">Industries</p>
            {INDUSTRY_LINKS.map(({ label, path }) => (
              <a key={path} href={withBase(path)} aria-current={isActive(path) ? 'page' : undefined} className={mobileLinkClass(isActive(path))} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <div className="mt-8" aria-hidden="true"></div>
            {SITE_LINKS.map(({ label, path }) => (
              <a key={path} href={withBase(path)} aria-current={isActive(path) ? 'page' : undefined} className={mobileLinkClass(isActive(path))} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href={LOGIN_URL} className={mobileLinkClass(false)} onClick={() => setMenuOpen(false)}>
              Login
            </a>
            <a href={withBase('book-a-demo/')} className="btn-primary mt-8 w-full" onClick={() => setMenuOpen(false)}>
              Request Demo
            </a>
          </div>
        </div>
      )}
    </>
  );
}
