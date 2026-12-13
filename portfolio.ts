type AppRoute = '/' | '/about' | '/portfolio' | '/contact';
type SectionName = 'about' | 'portfolio' | 'contact';
type PortfolioCategory =
  | 'Dashboard'
  | 'Database'
  | 'Project Control'
  | 'Document Control'
  | 'Project Coordinator Office';
type FilterCategory = 'Semua' | PortfolioCategory;
type PortfolioStatus = 'Active Template' | 'In Refinement' | 'Executive Ready';

interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  audienceLevel: string;
  sector: string;
  status: PortfolioStatus;
  tools: string[];
  summary: string;
  metric: string;
}

interface NextRouterLike {
  push: (href: string) => void;
}

const STORAGE_KEY = 'anggreini_portfolio_items_v1';

const CATEGORIES: FilterCategory[] = [
  'Semua',
  'Dashboard',
  'Database',
  'Project Control',
  'Document Control',
  'Project Coordinator Office',
];

const ROUTE_SECTIONS: Record<AppRoute, SectionName[]> = {
  '/': ['about', 'portfolio', 'contact'],
  '/about': ['about'],
  '/portfolio': ['portfolio'],
  '/contact': ['contact'],
};

const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'pmo-exec-dashboard',
    title: 'Dashboard KPI Portofolio Energi Terbarukan',
    category: 'Dashboard',
    audienceLevel: 'GM / Direksi',
    sector: 'Solar PV EPC (Anonim)',
    status: 'Executive Ready',
    tools: ['Microsoft Office', 'Microsoft Project', 'SQL'],
    summary:
      'Konsolidasi progres fisik, deviasi jadwal, dan status isu prioritas lintas paket pekerjaan dalam satu tampilan eksekutif.',
    metric: 'Waktu penyusunan laporan mingguan berkurang 40% (data simulasi).',
  },
  {
    id: 'pmo-master-database',
    title: 'Database Terpusat Progres & Risiko Proyek',
    category: 'Database',
    audienceLevel: 'Manager / GM',
    sector: 'Infrastruktur (Anonim)',
    status: 'Active Template',
    tools: ['SQL', 'Microsoft Office'],
    summary:
      'Skema tabel terstruktur untuk menyatukan data WBS, realisasi mingguan, dan daftar eskalasi isu agar siap diolah ke dashboard.',
    metric:
      '100% rekonsiliasi data lintas divisi dalam satu sumber (data simulasi).',
  },
  {
    id: 'pc-scurve-tracker',
    title: 'Template S-Curve & Eskalasi Deviasi Jadwal',
    category: 'Project Control',
    audienceLevel: 'Manager / GM / Direksi',
    sector: 'Solar PV EPC (Anonim)',
    status: 'Executive Ready',
    tools: ['Microsoft Project', 'Microsoft Office'],
    summary:
      'Pelacakan rencana vs. aktual mingguan beserta ambang batas peringatan dini untuk mendukung keputusan mitigasi cepat.',
    metric: 'Deteksi deviasi jadwal 2 minggu lebih awal (data simulasi).',
  },
  {
    id: 'dc-register-audit',
    title: 'Document Register & Kontrol Revisi EPC',
    category: 'Document Control',
    audienceLevel: 'Manager',
    sector: 'Solar PV EPC (Anonim)',
    status: 'Active Template',
    tools: ['Microsoft Office'],
    summary:
      'Tata kelola penomoran dokumen, pelacakan status review, riwayat revisi, dan jejak distribusi resmi untuk kesiapan audit.',
    metric:
      'Ketepatan pencarian dokumen revisi terbaru mencapai 99% (data simulasi).',
  },
  {
    id: 'pco-action-log',
    title: 'Log Koordinasi & Tindak Lanjut Action Items',
    category: 'Project Coordinator Office',
    audienceLevel: 'Manager / GM',
    sector: 'Infrastruktur (Anonim)',
    status: 'In Refinement',
    tools: ['Microsoft Office', 'Microsoft Project'],
    summary:
      'Rekap risalah rapat lintas fungsi dengan penanggung jawab, tenggat waktu, dan status penyelesaian yang terpantau.',
    metric:
      'Tingkat penyelesaian tindak lanjut tepat waktu naik 30% (data simulasi).',
  },
];

let activeCategory: FilterCategory = 'Semua';
let portfolioItems: PortfolioItem[] = loadPortfolio();
let isInitialized = false;

function isAppRoute(path: string): path is AppRoute {
  return path in ROUTE_SECTIONS;
}

/** Mengambil rute aktif dari hash fallback maupun pathname browser */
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

function loadPortfolio(): PortfolioItem[] {
  if (typeof window === 'undefined') {
    return [...DEFAULT_PORTFOLIO];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_PORTFOLIO];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as PortfolioItem[])
      : [...DEFAULT_PORTFOLIO];
  } catch {
    return [...DEFAULT_PORTFOLIO];
  }
}

function savePortfolio(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioItems));
  } catch {
    // Abaikan jika penyimpanan browser dibatasi
  }
}

function showToast(message: string): void {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  window.setTimeout(() => {
    toast.remove();
  }, 3000);
}

/** Sinkronisasi tampilan bagian halaman dengan pathname Next.js App Router */
function applyRoute(pathname?: string): void {
  const normalized: AppRoute = resolveCurrentRoute(pathname);
  const visibleSections = ROUTE_SECTIONS[normalized];

  document
    .querySelectorAll<HTMLElement>('[data-section]')
    .forEach((section) => {
      const name = section.getAttribute('data-section') as SectionName | null;
      section.classList.toggle(
        'is-hidden',
        !name || !visibleSections.includes(name),
      );
    });

  document.querySelectorAll<HTMLAnchorElement>('.nav-item').forEach((link) => {
    const isActive = link.getAttribute('data-route') === normalized;
    link.classList.toggle('is-active', isActive);
  });

  const routeLabel = document.getElementById('activeRouteLabel');
  if (routeLabel) routeLabel.textContent = normalized;

  const mobileNav = document.getElementById('mobileNav');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileNav && mobileBtn) {
    mobileNav.classList.add('is-hidden');
    mobileBtn.setAttribute('aria-expanded', 'false');
  }
}

function navigateTo(route: AppRoute, nextRouter?: NextRouterLike): void {
  if (nextRouter) {
    nextRouter.push(route);
  } else if (window.location.protocol === 'file:') {
    window.location.hash = route;
  } else if (window.location.pathname !== route) {
    try {
      window.history.pushState({ route }, '', route);
    } catch {
      window.location.hash = route;
    }
  }
  applyRoute(route);
}

function renderFilters(): void {
  const container = document.getElementById('categoryFilters');
  if (!container) return;
  container.innerHTML = '';

  CATEGORIES.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${category === activeCategory ? ' is-active' : ''}`;
    btn.textContent = category;
    btn.addEventListener('click', () => {
      activeCategory = category;
      renderFilters();
      renderPortfolio();
    });
    container.appendChild(btn);
  });
}

function openDetailModal(item: PortfolioItem): void {
  const modal = document.getElementById('detailModal');
  if (!modal) return;

  const setText = (id: string, value: string): void => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText('modalCategory', item.category);
  setText('modalTitle', item.title);
  setText('modalSummary', item.summary);
  setText('modalMetric', item.metric);

  const meta = document.getElementById('modalMeta');
  if (meta) {
    meta.innerHTML = '';
    [item.audienceLevel, item.sector, item.status].forEach((text) => {
      const badge = document.createElement('span');
      badge.className = 'pill pill-neutral';
      badge.textContent = text;
      meta.appendChild(badge);
    });
  }

  const tools = document.getElementById('modalTools');
  if (tools) {
    tools.innerHTML = '';
    item.tools.forEach((tool) => {
      const badge = document.createElement('span');
      badge.className = 'pill pill-lilac';
      badge.textContent = tool;
      tools.appendChild(badge);
    });
  }

  modal.classList.remove('is-hidden');
}

function renderPortfolio(): void {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered =
    activeCategory === 'Semua'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card portfolio-card';

    const body = document.createElement('div');
    body.className = 'portfolio-card-body';

    const top = document.createElement('div');
    top.className = 'portfolio-card-top';

    const catPill = document.createElement('span');
    catPill.className = 'pill pill-mint';
    catPill.textContent = item.category;

    const statusPill = document.createElement('span');
    statusPill.className =
      item.status === 'In Refinement'
        ? 'pill pill-yellow'
        : 'pill pill-neutral';
    statusPill.textContent = item.status;

    top.append(catPill, statusPill);

    const title = document.createElement('h3');
    title.textContent = item.title;

    const audience = document.createElement('p');
    audience.className = 'portfolio-audience';
    audience.textContent = `${item.audienceLevel} • ${item.sector}`;

    const summary = document.createElement('p');
    summary.className = 'muted';
    summary.textContent = item.summary;

    body.append(top, title, audience, summary);

    const actions = document.createElement('div');
    actions.className = 'portfolio-actions';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'btn btn-sm btn-mint';
    detailBtn.textContent = 'Detail';
    detailBtn.addEventListener('click', () => openDetailModal(item));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-sm btn-lilac';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => startEditItem(item));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-sm btn-subtle btn-delete';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => {
      portfolioItems = portfolioItems.filter((entry) => entry.id !== item.id);
      savePortfolio();
      renderPortfolio();
      showToast('Item portofolio dihapus.');
    });

    actions.append(detailBtn, editBtn, deleteBtn);
    card.append(body, actions);
    grid.appendChild(card);
  });
}

function startEditItem(item: PortfolioItem): void {
  const form = document.getElementById(
    'portfolioEditorForm',
  ) as HTMLFormElement | null;
  if (!form) return;
  form.classList.remove('is-hidden');
  const setFieldValue = (id: string, value: string): void => {
    const el = document.getElementById(id) as
      | HTMLInputElement
      | HTMLSelectElement
      | HTMLTextAreaElement
      | null;
    if (el) el.value = value;
  };
  const heading = document.getElementById('editorHeading');
  if (heading) heading.textContent = 'Edit Item Portofolio';
  setFieldValue('itemId', item.id);
  setFieldValue('itemTitle', item.title);
  setFieldValue('itemCategory', item.category);
  setFieldValue('itemAudience', item.audienceLevel);
  setFieldValue('itemSector', item.sector);
  setFieldValue('itemStatus', item.status);
  setFieldValue('itemTools', item.tools.join(', '));
  setFieldValue('itemSummary', item.summary);
  setFieldValue('itemMetric', item.metric);
  form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyTextSafely(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Titik masuk inisialisasi (dapat dipanggil dari useEffect pada halaman Next.js) */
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

  document.getElementById('toggleEditorBtn')?.addEventListener('click', () => {
    const form = document.getElementById(
      'portfolioEditorForm',
    ) as HTMLFormElement | null;
    if (!form) return;
    form.reset();
    const idInput = document.getElementById(
      'itemId',
    ) as HTMLInputElement | null;
    if (idInput) idInput.value = '';
    const heading = document.getElementById('editorHeading');
    if (heading) heading.textContent = 'Tambah Item Portofolio';
    form.classList.toggle('is-hidden');
  });

  document.getElementById('cancelEditorBtn')?.addEventListener('click', () => {
    document.getElementById('portfolioEditorForm')?.classList.add('is-hidden');
  });

  document
    .getElementById('portfolioEditorForm')
    ?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget as HTMLFormElement;
      const getVal = (id: string): string =>
        (
          document.getElementById(id) as
            | HTMLInputElement
            | HTMLSelectElement
            | HTMLTextAreaElement
            | null
        )?.value.trim() ?? '';

      const id = getVal('itemId') || `item-${Date.now()}`;
      const toolsRaw = getVal('itemTools');
      const entry: PortfolioItem = {
        id,
        title: getVal('itemTitle'),
        category: (getVal('itemCategory') || 'Dashboard') as PortfolioCategory,
        audienceLevel: getVal('itemAudience'),
        sector: getVal('itemSector') || 'Proyek Energi (Anonim)',
        status: (getVal('itemStatus') || 'Active Template') as PortfolioStatus,
        tools: toolsRaw
          ? toolsRaw
              .split(',')
              .map((tool) => tool.trim())
              .filter(Boolean)
          : ['Microsoft Office'],
        summary: getVal('itemSummary'),
        metric:
          getVal('itemMetric') ||
          'Metrik simulasi untuk demonstrasi portofolio.',
      };

      const idx = portfolioItems.findIndex((item) => item.id === id);
      if (idx >= 0) {
        portfolioItems[idx] = entry;
        showToast('Item portofolio berhasil diperbarui.');
      } else {
        portfolioItems.unshift(entry);
        showToast('Item portofolio baru ditambahkan.');
      }

      savePortfolio();
      renderPortfolio();
      form.classList.add('is-hidden');
      form.reset();
    });

  document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
    const json = JSON.stringify(portfolioItems, null, 2);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(json)
        .then(() => showToast('JSON portofolio disalin ke clipboard.'))
        .catch(() => {
          copyTextSafely(json);
          showToast('JSON portofolio disiapkan untuk disalin.');
        });
    } else {
      copyTextSafely(json);
      showToast('JSON portofolio disalin ke clipboard.');
    }
  });

  document.getElementById('resetDataBtn')?.addEventListener('click', () => {
    portfolioItems = [...DEFAULT_PORTFOLIO];
    savePortfolio();
    renderPortfolio();
    showToast('Template portofolio dikembalikan ke awal.');
  });

  document.getElementById('closeModalBtn')?.addEventListener('click', () => {
    document.getElementById('detailModal')?.classList.add('is-hidden');
  });

  document.getElementById('detailModal')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) {
      (event.currentTarget as HTMLElement).classList.add('is-hidden');
    }
  });

  document
    .getElementById('contactForm')
    ?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget as HTMLFormElement;
      const name =
        (
          document.getElementById('contactName') as HTMLInputElement | null
        )?.value.trim() ?? '';
      const email =
        (
          document.getElementById('contactEmail') as HTMLInputElement | null
        )?.value.trim() ?? '';
      if (!name || !email.includes('@')) {
        showToast('Mohon isi nama dan alamat email yang valid.');
        return;
      }
      form.reset();
      showToast(`Terima kasih, ${name}. Pesan simulasi Anda telah dicatat.`);
    });

  renderFilters();
  renderPortfolio();
  applyRoute();
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => initPortfolioApp());
  } else {
    initPortfolioApp();
  }
}

export { applyRoute, initPortfolioApp };
export type {
  AppRoute,
  SectionName,
  PortfolioCategory,
  FilterCategory,
  PortfolioStatus,
  PortfolioItem,
  NextRouterLike,
};
