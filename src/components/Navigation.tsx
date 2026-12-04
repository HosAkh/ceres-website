import { useEffect, useRef, useState } from 'react';

interface Props {
  currentPath?: string;
}

const CASE_LINKS = [
  { label: 'Tier 1 Automotive', path: 'tier-one/' },
  { label: 'Tier 1 Procurement', path: 'procurement/' },
  { label: 'Tariffs & USMCA', path: 'tariffs/' },
  { label: 'Scenario Studio', path: 'scenarios/' },
  { label: 'Hospitals & Health Systems', path: 'hospitals/' },
  { label: 'Pharmaceutical Supply', path: 'pharma/' },
  { label: 'Consumer Packaged Goods', path: 'cpg/' },
  { label: 'Investment Firms', path: 'investment-firms/' },
];

const SITE_LINKS = [
  { label: 'Case Studies', path: 'case-studies/' },
  { label: 'Pilots & Pricing', path: 'pilots/' },
  { label: 'Security & Trust', path: 'security-trust/' },
  { label: 'Integrations', path: 'integrations/' },
  { label: 'Company', path: 'about/' },
];

const LOGIN_URL = 'https://nxt.cerestech.co';

export default function Navigation({ currentPath = '' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [casesOpen, setCasesOpen] = useState(false);
  const casesRef = useRef<HTMLDivElement>(null);
  const casesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // True while the dropdown is open only because the pointer is over it. The
  // click that follows a hover (or a tap on a touch screen) then keeps it open.
  const openedByHover = useRef(false);

  const baseUrl = import.meta.env.BASE_URL;
  const withBase = (path: string) => `${baseUrl.replace(/\/?$/, '/')}${path.replace(/^\/+/, '')}`;
  const isActive = (path: string) => currentPath.includes(path.replace(/\/$/, ''));
  const onCasePage = CASE_LINKS.some(({ path }) => isActive(path));

  // Close the dropdown on Escape or a click outside it. Escape hands keyboard
  // focus back to the button that opened it.
  useEffect(() => {
    if (!casesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setCasesOpen(false);
      casesButtonRef.current?.focus();
    };
    const onPointer = (event: MouseEvent) => {
      if (!casesRef.current?.contains(event.target as Node)) setCasesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [casesOpen]);

  // While the phone menu is open: the page behind it cannot scroll or take
  // keyboard focus, and Escape closes the menu and returns focus to its button.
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
    // The menu and its button are hidden from 1024px up. If the screen grows
    // past that while the menu is open (a tablet rotated to landscape), close
    // it so the page is never left locked behind a menu nobody can see.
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

  const openOnHover = () => {
    if (casesOpen) return;
    openedByHover.current = true;
    setCasesOpen(true);
  };
  const closeCases = () => {
    openedByHover.current = false;
    setCasesOpen(false);
  };
  const toggleCases = () => {
    if (casesOpen && openedByHover.current) {
      openedByHover.current = false; // hover opened it; the click keeps it open
      return;
    }
    openedByHover.current = false;
    setCasesOpen((open) => !open);
  };
  // Close when keyboard focus moves out of the dropdown.
  const closeWhenFocusLeaves = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && !casesRef.current?.contains(next)) closeCases();
  };

  const linkBase = 'font-body text-[0.9375rem] font-medium transition-colors';
  const currentUnderline = 'underline decoration-2 underline-offset-8';
  const linkClass = (active: boolean, underline = true) =>
    `${linkBase} ${active ? `text-primary ${underline ? currentUnderline : ''}` : 'text-secondary hover:text-white'}`;
  // A header link fills the bar's height. Its focus ring is drawn inside the bar,
  // with side padding so the ring clears the first and last letters.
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
          <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
            <div
              ref={casesRef}
              className="relative"
              onMouseEnter={openOnHover}
              onMouseLeave={() => {
                if (!casesRef.current?.querySelector(':focus-visible')) closeCases();
              }}
              onFocusOut={closeWhenFocusLeaves}
            >
              <button
                ref={casesButtonRef}
                type="button"
                className={`${linkClass(onCasePage, false)} ${headerItem} gap-1`}
                aria-expanded={casesOpen}
                aria-controls="example-cases-menu"
                onClick={toggleCases}
              >
                <span className={onCasePage ? currentUnderline : ''}>Example Cases</span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-[1.125rem] transition-transform ${casesOpen ? 'rotate-180' : ''}`}
                >
                  expand_more
                </span>
              </button>
              <div
                id="example-cases-menu"
                className={`absolute left-0 top-full w-72 border border-outline-variant/40 bg-surface-container-high py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] ${
                  casesOpen ? 'block' : 'hidden'
                }`}
              >
                {CASE_LINKS.map(({ label, path }) => (
                  <a
                    key={path}
                    href={withBase(path)}
                    aria-current={isActive(path) ? 'page' : undefined}
                    className={`block px-4 py-2.5 hover:bg-surface-bright focus-visible:[outline-offset:-2px] ${linkClass(isActive(path))}`}
                  >
                    {label}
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
            {/* Hidden on the very narrowest phones, where the hero and the menu both offer it. */}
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
            <p className="section-label">Example Cases</p>
            {CASE_LINKS.map(({ label, path }) => (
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
