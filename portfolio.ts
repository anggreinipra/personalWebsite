type AppRoute = '/' | '/about' | '/portfolio' | '/contact';
type SectionName = 'home' | 'about' | 'portfolio' | 'contact';
type PortfolioCategory =
  | 'Project Management Office'
  | 'Project Control'
  | 'Document Control'
  | 'Boardgame'
  | 'Software Engineer';
type FilterCategory = 'Semua' | PortfolioCategory;

interface NextRouterLike {
  push: (href: string) => void;
}

const CATEGORIES: FilterCategory[] = [
  'Semua',
  'Project Management Office',
  'Project Control',
  'Document Control',
  'Boardgame',
  'Software Engineer',
];

const ROUTE_SECTIONS: Record<AppRoute, SectionName> = {
  '/': 'home',
  '/about': 'about',
  '/portfolio': 'portfolio',
  '/contact': 'contact',
};

let activeCategory: FilterCategory = 'Semua';
let isInitialized = false;

function isAppRoute(path: string): path is AppRoute {
  return path in ROUTE_SECTIONS;
}

/** Mengambil rute aktif dari parameter, hash fallback, atau pathname browser */
function resolveCurrentRoute(rawPath?: string): AppRoute {
  if (rawPath && isAppRoute(rawPath)) {
    return rawPath;
  }
  const hashRoute = window.location.hash.replace(/^#/, '');
  if (isAppRoute(hashRoute)) {
    return hashRoute;
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  return isAppRoute(pathname) ? pathname : '/';
}

/** Menutup menu navigasi seluler jika sedang terbuka */
function closeMobileMenu(): void {
  const mobileNav = document.getElementById('mobileNav');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileNav) {
    mobileNav.classList.add('is-hidden');
  }
  if (mobileMenuBtn) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
}

/** Menampilkan satu halaman aktif sesuai rute (/, /about, /portfolio, /contact) */
function applyRoute(pathname?: string): void {
  const normalized: AppRoute = resolveCurrentRoute(pathname);
  const targetSection = ROUTE_SECTIONS[normalized];

  document
    .querySelectorAll<HTMLElement>('[data-section]')
    .forEach((section) => {
      const name = section.getAttribute('data-section') as SectionName | null;
      section.classList.toggle('is-hidden', name !== targetSection);
    });

  document.querySelectorAll<HTMLAnchorElement>('.nav-item').forEach((link) => {
    const isActive = link.getAttribute('data-route') === normalized;
    link.classList.toggle('is-active', isActive);
  });

  const routeLabel = document.getElementById('activeRouteLabel');
  if (routeLabel) {
    routeLabel.textContent = normalized;
  }

  closeMobileMenu();
}

/** Navigasi antarhalaman dengan dukungan Next.js router atau fallback browser */
function navigateTo(route: AppRoute, nextRouter?: NextRouterLike): void {
  if (nextRouter) {
    nextRouter.push(route);
    applyRoute(route);
    return;
  }

  try {
    if (window.location.protocol === 'file:') {
      window.location.hash = route;
    } else {
      window.history.pushState({ route }, '', route);
    }
  } catch {
    window.location.hash = route;
  }

  applyRoute(route);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Memfilter kartu kategori portofolio langsung dari elemen HTML */
function applyCategoryFilter(): void {
  document.querySelectorAll<HTMLElement>('[data-category]').forEach((card) => {
    const category = card.getAttribute('data-category');
    const shouldShow =
      activeCategory === 'Semua' || category === activeCategory;
    card.classList.toggle('is-hidden', !shouldShow);
  });

  document
    .querySelectorAll<HTMLButtonElement>('#categoryFilters button')
    .forEach((btn) => {
      const isSelected = btn.getAttribute('data-filter') === activeCategory;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
}

/** Merender tombol filter untuk 5 kategori portofolio */
function renderFilters(): void {
  const container = document.getElementById('categoryFilters');
  if (!container) return;
  container.innerHTML = '';

  CATEGORIES.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.textContent = category;
    btn.setAttribute('data-filter', category);
    btn.setAttribute('aria-pressed', String(category === activeCategory));
    btn.addEventListener('click', () => {
      activeCategory = category;
      applyCategoryFilter();
    });
    container.appendChild(btn);
  });

  applyCategoryFilter();
}

/** Titik masuk inisialisasi (aman dipanggil ulang dari useEffect Next.js) */
function initPortfolioApp(nextRouter?: NextRouterLike): void {
  if (isInitialized) {
    applyRoute();
    return;
  }
  isInitialized = true;

  document
    .querySelectorAll<HTMLAnchorElement>('.route-link')
    .forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetRoute = link.getAttribute('data-route');
        if (!targetRoute || !isAppRoute(targetRoute)) return;
        event.preventDefault();
        navigateTo(targetRoute, nextRouter);
      });
    });

  window.addEventListener('popstate', () => applyRoute());
  window.addEventListener('hashchange', () => applyRoute());

  document
    .getElementById('mobileMenuBtn')
    ?.addEventListener('click', (event) => {
      const nav = document.getElementById('mobileNav');
      const btn = event.currentTarget as HTMLButtonElement;
      if (!nav) return;
      const isHidden = nav.classList.toggle('is-hidden');
      btn.setAttribute('aria-expanded', String(!isHidden));
    });

  renderFilters();
  applyRoute();
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => initPortfolioApp());
  } else {
    initPortfolioApp();
  }
}

export { applyRoute, initPortfolioApp, navigateTo };
export type {
  AppRoute,
  SectionName,
  PortfolioCategory,
  FilterCategory,
  NextRouterLike,
};
