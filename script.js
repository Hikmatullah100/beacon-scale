/* ==========================================================================
   BeaconScale — Pure Vanilla JavaScript Static Application
   Zero React, Zero Node.js, Zero Build Dependencies
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let logoCounter = 0;

  function renderBrandLogo(size = 'md', showWordmark = true) {
    logoCounter += 1;
    const uid = `b${logoCounter}`;
    const symbolCls =
      size === 'sm' ? 'brand-symbol-sm' : size === 'lg' ? 'brand-symbol-lg' : 'brand-symbol-md';
    const wordCls =
      size === 'sm' ? 'brand-wordmark-sm' : 'brand-wordmark-md';

    return `
      <span class="brand-lockup">
        <span class="brand-symbol-wrap ${symbolCls}">
          <span aria-hidden="true" class="brand-symbol-glow"></span>
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="brand-svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-${uid}" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#102C50" />
                <stop offset="100%" stop-color="#071629" />
              </linearGradient>
              <linearGradient id="gold-${uid}" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FF923D" />
                <stop offset="55%" stop-color="#F5C16C" />
                <stop offset="100%" stop-color="#FFE1A8" />
              </linearGradient>
              <linearGradient id="blue-${uid}" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#63B3ED" />
                <stop offset="100%" stop-color="#2583E8" />
              </linearGradient>
              <linearGradient id="streak-${uid}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FF923D" stop-opacity="0" />
                <stop offset="50%" stop-color="#F5C16C" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#63B3ED" stop-opacity="0" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#bg-${uid})" stroke="url(#blue-${uid})" stroke-opacity="0.45" stroke-width="1.5" />
            <g class="animate-orbit-slow">
              <rect x="4" y="4" width="56" height="56" rx="14" fill="none" stroke="url(#streak-${uid})" stroke-width="1.75" stroke-dasharray="34 150" stroke-linecap="round" />
            </g>
            <path d="M23 17H36.5C41.8 17 45.5 20 45.5 24.4C45.5 27.6 43.4 30.1 40.2 31.1C44.2 32 46.8 34.9 46.8 39C46.8 44.1 42.7 47.5 36.8 47.5H23V17Z" transform="translate(2.2, 2.2)" fill="#040D1A" stroke="#2583E8" stroke-opacity="0.45" stroke-width="1.2" />
            <path d="M21.5 16.5H35.5C40.7 16.5 44.3 19.4 44.3 23.7C44.3 26.8 42.3 29.2 39.2 30.2C43.1 31.1 45.6 34 45.6 38C45.6 43 41.6 46.5 35.8 46.5H21.5V16.5Z" fill="url(#bg-${uid})" stroke="url(#gold-${uid})" stroke-width="2.4" stroke-linejoin="round" />
            <path d="M27.5 21.5H34.4C37.1 21.5 38.8 22.8 38.8 24.8C38.8 26.8 37.1 28.1 34.4 28.1H27.5V21.5Z" fill="#071629" stroke="#63B3ED" stroke-opacity="0.7" stroke-width="1.4" />
            <path d="M27.5 33.4H35.1C38.1 33.4 40 34.9 40 37.4C40 39.9 38.1 41.4 35.1 41.4H27.5V33.4Z" fill="#071629" stroke="url(#gold-${uid})" stroke-opacity="0.85" stroke-width="1.4" />
            <line x1="24.2" y1="19" x2="24.2" y2="44" stroke="url(#gold-${uid})" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </span>
        ${
          showWordmark
            ? `<span class="brand-wordmark ${wordCls}"><span style="color:#F5F8FF">Beacon</span><span class="text-gradient-gold">Scale</span></span>`
            : ''
        }
      </span>
    `;
  }

  /* Crisp Inline SVG Icons */
  const SVG_PATHS = {
    ArrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    ArrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    ArrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    ChevronDown: '<path d="m6 9 6 6 6-6"/>',
    ChevronLeft: '<path d="m15 18-6-6 6-6"/>',
    ChevronRight: '<path d="m9 18 6-6-6-6"/>',
    Menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    X: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    RotateCw: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    Check: '<path d="M20 6 9 17l-5-5"/>',
    CheckCircle2: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    AlertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    AlertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    Shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    ShieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    Send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    Copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    Loader2: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    Quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    Star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    Mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    Phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    MapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    Globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    Compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    Layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    TrendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    Cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    FileSearch: '<path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="m9 18-1.5-1.5"/><circle cx="5" cy="14" r="3"/>',
    Languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    ShoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    Search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    ClipboardCheck: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    Link2: '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
    SlidersHorizontal: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    BarChart3: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    Share2: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    Target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    CalendarDays: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    Palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    MessagesSquare: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    Activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    MousePointerClick: '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
    PlayCircle: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    Repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    Gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    Smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    Sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    Eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    BookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    PenTool: '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
    FileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    Newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    Anchor: '<circle cx="12" cy="5" r="3"/><line x1="12" x2="12" y1="22" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',
    Award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  };

  function icon(name, size = 16, extraCls = '', filled = false) {
    const inner = SVG_PATHS[name] || SVG_PATHS.Compass;
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${
      filled ? 'currentColor' : 'none'
    }" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${extraCls}" aria-hidden="true">${inner}</svg>`;
  }

  /* ==========================================================================
     SERVICES DATA (34 Services Across 5 Categories)
     ========================================================================== */
  const SERVICE_CATEGORIES = [
    {
      id: 'seo',
      label: 'Search Engine Optimization (SEO)',
      shortLabel: 'SEO (12)',
      description:
        'Technical architecture, search intent capture, local and global visibility, and compounding organic traffic.',
    },
    {
      id: 'social-media',
      label: 'Social Media Marketing',
      shortLabel: 'Social Media (6)',
      description:
        'Editorial content calendars, brand storytelling, community dialogue, and audience-to-lead funnels.',
    },
    {
      id: 'paid-advertising',
      label: 'Paid Advertising',
      shortLabel: 'Paid Ads (6)',
      description:
        'High-intent search campaigns, social acquisition, YouTube storytelling, remarketing, and conversion rate optimization.',
    },
    {
      id: 'search-ai',
      label: 'Search & AI Optimization',
      shortLabel: 'Search & AI (4)',
      description:
        'Generative Engine Optimization (GEO), App Store visibility (ASO), and entity authority for AI answer engines.',
    },
    {
      id: 'content-authority',
      label: 'Content & Authority Marketing',
      shortLabel: 'Content & Authority (6)',
      description:
        'Authoritative editorial publishing, digital PR, guest placement, and sustainable domain reputation.',
    },
  ];

  const seoStages = (focusTitle, focusSummary) => [
    { step: '01', title: 'Website Audit', summary: 'Diagnostic crawl of site architecture, indexability, and Core Web Vitals.', input: 'Server logs, crawl map, Search Console data', output: 'Prioritized technical & structural issue backlog', momentumIndex: 18, visibilityIndex: 15 },
    { step: '02', title: 'Keyword Strategy', summary: 'Mapping commercial, informational, and comparative search demand to URLs.', input: 'Market demand signals & competitor SERP gaps', output: 'Intent-clustered keyword & topic blueprint', momentumIndex: 35, visibilityIndex: 28 },
    { step: '03', title: focusTitle, summary: focusSummary, input: 'Editorial briefs, schema specs, and page templates', output: 'Production-deployed on-site & structural upgrades', momentumIndex: 56, visibilityIndex: 49 },
    { step: '04', title: 'Search Visibility', summary: 'Expanded page-one footprint and rich snippet eligibility across target queries.', input: 'Re-indexed URLs and strengthened internal links', output: 'Broader non-branded impression share', momentumIndex: 74, visibilityIndex: 72 },
    { step: '05', title: 'Organic Traffic', summary: 'Qualified visitors discovering high-relevance landing pages without paid clicks.', input: 'Compelling SERP titles and rich search positioning', output: 'Consistent intent-aligned search sessions', momentumIndex: 88, visibilityIndex: 86 },
    { step: '06', title: 'Conversions', summary: 'Turning organic readers into demo requests, inquiries, and product sales.', input: 'Frictionless UX and contextual conversion paths', output: 'Measurable organic pipeline contribution', momentumIndex: 96, visibilityIndex: 95 },
  ];

  const socialStages = (focusTitle, focusSummary) => [
    { step: '01', title: 'Brand Strategy', summary: 'Defining voice, visual system, and audience positioning pillars.', input: 'Audience insights & brand identity guidelines', output: 'Channel narrative & positioning playbook', momentumIndex: 20, visibilityIndex: 18 },
    { step: '02', title: 'Content Creation', summary: focusSummary, input: 'Creative briefs, hooks, and visual templates', output: 'Platform-native carousels, reels, and editorial posts', momentumIndex: 38, visibilityIndex: 34 },
    { step: '03', title: focusTitle, summary: 'Consistent cadence scheduled across peak audience activity windows.', input: 'Approved monthly production calendar', output: 'Synchronized multi-platform presence', momentumIndex: 58, visibilityIndex: 55 },
    { step: '04', title: 'Engagement', summary: 'Active dialogue, comment moderation, and share-worthy industry hooks.', input: 'Community prompts and responsive conversation', output: 'Higher organic reach & audience affinity', momentumIndex: 74, visibilityIndex: 73 },
    { step: '05', title: 'Audience Growth', summary: 'Compounding follower trust and recurring brand recall in target niches.', input: 'Algorithmic distribution & peer shares', output: 'Qualified community base', momentumIndex: 87, visibilityIndex: 88 },
    { step: '06', title: 'Leads', summary: 'Warm social followers converting via bio funnels, DMs, and gated resources.', input: 'Value-first CTAs and retargeting alignment', output: 'Inbound inquiries from social touchpoints', momentumIndex: 95, visibilityIndex: 94 },
  ];

  const adsStages = (focusTitle, focusSummary) => [
    { step: '01', title: 'Audience Research', summary: 'Segmenting buyer intent, search behavior, and high-value demographic cohorts.', input: 'Customer profiles, search query logs, CRM data', output: 'Precision targeting & messaging matrix', momentumIndex: 22, visibilityIndex: 20 },
    { step: '02', title: 'Campaign Setup', summary: 'Architecting clean account structures, negative lists, and conversion tracking.', input: 'Server-side tracking, pixel events, UTMs', output: 'Verified attribution & segmented ad groups', momentumIndex: 42, visibilityIndex: 40 },
    { step: '03', title: focusTitle, summary: focusSummary, input: 'Validated ad creative and bidding guardrails', output: 'Controlled live impression delivery', momentumIndex: 62, visibilityIndex: 64 },
    { step: '04', title: 'Optimization', summary: 'Iterative bid adjustments, creative rotation, and search term pruning.', input: 'Click-through, hook-rate, and cost-per-lead data', output: 'Reduced wasted spend & stronger quality scores', momentumIndex: 79, visibilityIndex: 77 },
    { step: '05', title: 'Conversions', summary: 'Aligning ad promise directly with focused, fast-loading landing pages.', input: 'Message-matched landing layouts & A/B tests', output: 'Higher visitor-to-lead completion rate', momentumIndex: 90, visibilityIndex: 89 },
    { step: '06', title: 'ROI Analysis', summary: 'Connecting ad spend directly to qualified sales opportunities and payback.', input: 'CRM stage outcomes and blended CAC metrics', output: 'Data-backed budget scaling decisions', momentumIndex: 97, visibilityIndex: 95 },
  ];

  const aiStages = (focusTitle, focusSummary) => [
    { step: '01', title: 'Content Analysis', summary: 'Evaluating how AI engines and app ecosystems currently interpret your brand.', input: 'Brand entities, prompts, and store/SERP baselines', output: 'Citation & visibility gap report', momentumIndex: 20, visibilityIndex: 18 },
    { step: '02', title: 'Entity Optimization', summary: focusSummary, input: 'Schema graphs, structured data, and semantic clarity', output: 'Machine-readable brand authority signals', momentumIndex: 44, visibilityIndex: 41 },
    { step: '03', title: focusTitle, summary: 'Structuring answers, comparisons, and metadata for generative retrieval.', input: 'Direct-answer editorial blocks & verified facts', output: 'Increased retrieval readiness across AI surfaces', momentumIndex: 68, visibilityIndex: 66 },
    { step: '04', title: 'Brand Mentions', summary: 'Corroborating brand reputation across trusted third-party sources.', input: 'Industry citations, reviews, and reference articles', output: 'Consistent multi-source trust consensus', momentumIndex: 84, visibilityIndex: 85 },
    { step: '05', title: 'Qualified Discovery', summary: 'High-intent buyers discovering your solution inside synthesized answers.', input: 'Prominent citations and recommendation presence', output: 'Zero-click awareness & high-intent referrals', momentumIndex: 95, visibilityIndex: 96 },
  ];

  const authorityStages = (focusTitle, focusSummary) => [
    { step: '01', title: 'Publisher Research', summary: 'Vetting relevant industry journals, editorial sites, and topical publications.', input: 'Niche topical relevance & editorial quality checks', output: 'Curated tier-one outreach shortlist', momentumIndex: 18, visibilityIndex: 16 },
    { step: '02', title: 'Outreach', summary: 'Building genuine relationships with editors through tailored article pitches.', input: 'Original research angles & expert commentary', output: 'Confirmed editorial placements', momentumIndex: 36, visibilityIndex: 34 },
    { step: '03', title: focusTitle, summary: focusSummary, input: 'Deeply researched, non-promotional writing', output: 'Published thought-leadership assets', momentumIndex: 58, visibilityIndex: 55 },
    { step: '04', title: 'Backlinks', summary: 'Earning natural, contextual citations pointing to core resource pages.', input: 'Editorial anchor diversity & link placement', output: 'Stronger domain-level authority profile', momentumIndex: 76, visibilityIndex: 74 },
    { step: '05', title: 'Brand Authority', summary: 'Positioning executives and your organization as credible category voices.', input: 'Consistent bylines and multi-channel syndication', output: 'Elevated buyer confidence during evaluation', momentumIndex: 89, visibilityIndex: 88 },
    { step: '06', title: 'Referral Traffic', summary: 'Capturing curious readers directly from trusted publications to your site.', input: 'Helpful contextual references & next-step guides', output: 'Pre-warmed inbound sessions & leads', momentumIndex: 96, visibilityIndex: 94 },
  ];

  const SERVICES = [
    {
      id: 'seo-1', slug: 'technical-seo', name: 'Technical SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Cpu',
      shortDescription: 'Crawl budget optimization, Core Web Vitals engineering, JavaScript rendering fixes, and structured schema deployment.',
      overview: 'Technical SEO ensures search engines can discover, render, and index your most valuable pages without friction. We eliminate structural bottlenecks, resolve duplicate indexation, accelerate page speed, and implement clean JSON-LD schema.',
      objectives: ['Eliminate crawl traps, broken redirect chains, and orphan pages', 'Improve Core Web Vitals (LCP, INP, CLS) across mobile and desktop templates', 'Establish clean canonical, XML sitemap, and robots.txt governance', 'Deploy rich Schema.org structured data for enhanced search appearance'],
      benefits: ['Faster discovery and indexing of newly published product and content pages', 'Higher user retention driven by snappy page-load responsiveness', 'Stronger foundation that amplifies every content and link-building effort', 'Reduced risk of accidental de-indexing during site migrations or redesigns'],
      workingProcess: [
        { title: 'Full Crawl & Log File Inspection', detail: 'Compare how search bots actually spend crawl budget versus business priorities.' },
        { title: 'Rendering & Speed Diagnostics', detail: 'Audit client-side JS dependencies, bundle weight, and critical CSS delivery.' },
        { title: 'Architecture & Canonical Spec', detail: 'Provide developer-ready Jira/Linear tickets with exact code examples.' },
        { title: 'QA & Post-Release Monitoring', detail: 'Verify production deployments in Search Console before closing sprints.' },
      ],
      growthStages: seoStages('Technical Optimization', 'Resolving crawl bottlenecks, Core Web Vitals, canonicals, and schema markup.'),
      growthChartCaption: 'Illustrative Technical SEO Momentum Trajectory',
      relatedSlugs: ['seo-audits', 'on-page-seo', 'international-seo'],
    },
    {
      id: 'seo-2', slug: 'on-page-seo', name: 'On-Page SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'FileSearch',
      shortDescription: 'Semantic heading hierarchy, intent-matched copywriting, internal link sculpting, and click-worthy SERP metadata.',
      overview: 'On-Page SEO aligns each page’s HTML structure, copy depth, and internal links with what buyers are genuinely searching for. We turn underperforming pages into clear, comprehensive resources that earn both rankings and clicks.',
      objectives: ['Align title tags, meta descriptions, and H1–H3 hierarchy with search intent', 'Eliminate keyword cannibalization across overlapping service or blog URLs', 'Build contextual internal linking hubs that distribute authority cleanly', 'Enhance page scannability with structured comparisons and clear CTAs'],
      benefits: ['Higher organic click-through rates from competitive search results', 'Clearer topical signals for both traditional crawlers and AI parsers', 'Longer on-page engagement and lower pogo-sticking bounce behavior', 'Immediate improvements on existing pages without building new sites from scratch'],
      workingProcess: [
        { title: 'URL-to-Intent Mapping', detail: 'Assign primary and secondary semantic topics to every core landing page.' },
        { title: 'SERP Gap & Entity Analysis', detail: 'Identify subtopics and buyer questions missing from current copy.' },
        { title: 'Metadata & Structural Rewrite', detail: 'Craft natural, persuasive titles, headers, and internal anchor links.' },
        { title: 'CTR & Ranking Tracking', detail: 'Measure post-update impression and click improvements over 30–60 days.' },
      ],
      growthStages: seoStages('On-Page Optimization', 'Refining semantic headings, search-intent copy, metadata, and internal linking.'),
      growthChartCaption: 'Illustrative On-Page Optimization Trajectory',
      relatedSlugs: ['content-optimization', 'keyword-research', 'technical-seo'],
    },
    {
      id: 'seo-3', slug: 'off-page-seo', name: 'Off-Page SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Globe',
      shortDescription: 'Digital PR, editorial brand citations, reputation signals, and high-trust external authority building.',
      overview: 'Off-Page SEO builds the external trust signals that differentiate authoritative brands from lookalike websites. Through editorial mentions, unlinked brand citations, and industry partnerships, we strengthen your domain’s standing across the web.',
      objectives: ['Grow referring domain quality from relevant, editorially vetted websites', 'Convert unlinked brand mentions and press appearances into clean citations', 'Protect brand search reputation across review hubs and industry directories', 'Anchor external authority around your highest-value commercial pillars'],
      benefits: ['Greater competitiveness on high-value commercial keywords', 'Natural referral traffic from respected industry publications', 'Stronger trust signals that also reinforce Generative Engine citations', 'Sustainable authority growth built strictly on white-hat editorial standards'],
      workingProcess: [
        { title: 'Backlink & Citation Audit', detail: 'Benchmark existing domain authority and toxic risk against top competitors.' },
        { title: 'Linkable Asset Ideation', detail: 'Package proprietary insights, tools, or guides worth citing naturally.' },
        { title: 'Targeted Editorial Outreach', detail: 'Connect with journalists, editors, and niche resource curators.' },
        { title: 'Authority Velocity Review', detail: 'Track referring domain quality and target page ranking lift.' },
      ],
      growthStages: seoStages('Authority Signals', 'Earning editorial citations, digital PR mentions, and trusted domain references.'),
      growthChartCaption: 'Illustrative Off-Page Authority Trajectory',
      relatedSlugs: ['link-building', 'guest-posting', 'brand-authority-development'],
    },
    {
      id: 'seo-4', slug: 'local-seo', name: 'Local SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'MapPin',
      shortDescription: 'Google Business Profile optimization, local map pack prominence, geo-landing pages, and citation consistency.',
      overview: 'Local SEO puts your business front and center when nearby customers search with immediate intent. We optimize your map pack presence, standardize directory citations, and structure hyper-relevant city and service-area pages.',
      objectives: ['Maximize visibility in Google Map Pack and localized organic results', 'Standardize Name, Address, and Phone (NAP) consistency across key directories', 'Build distinct, genuinely helpful location pages without thin doorway copy', 'Implement structured review generation workflows and local schema'],
      benefits: ['Higher volume of local phone calls, direction requests, and appointment bookings', 'Stronger neighborhood and regional brand trust through authentic customer reviews', 'Clean multi-location management from a single unified reporting view', 'Protection against inaccurate third-party business listings'],
      workingProcess: [
        { title: 'Local Footprint Audit', detail: 'Check map pack rankings by zip code and uncover citation inconsistencies.' },
        { title: 'GBP & Category Tuning', detail: 'Optimize primary/secondary categories, services, Q&A, and visual updates.' },
        { title: 'Geo-Page Architecture', detail: 'Launch localized landing pages featuring real regional proof and local schema.' },
        { title: 'Review & Map Tracking', detail: 'Monitor local actions, calls, and directional clicks monthly.' },
      ],
      growthStages: seoStages('Local Optimization', 'Optimizing Google Business Profiles, NAP citations, and regional landing pages.'),
      growthChartCaption: 'Illustrative Local Map & Organic Trajectory',
      relatedSlugs: ['on-page-seo', 'technical-seo', 'competitor-analysis'],
    },
    {
      id: 'seo-5', slug: 'international-seo', name: 'International SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Languages',
      shortDescription: 'Multi-regional hreflang architecture, ccTLD/subfolder governance, and native-intent localization across borders.',
      overview: 'Expanding into new countries requires more than literal translation. Our International SEO framework configures clean hreflang tags, URL structures, and culturally localized keyword strategies so each market sees the right page in the right language.',
      objectives: ['Select and implement optimal domain structures (ccTLDs, subfolders, or subdomains)', 'Deploy error-free bidirectional hreflang and x-default tag matrices', 'Conduct native keyword research reflecting local phrasing and buying habits', 'Prevent cross-region content duplication and wrong-country SERP cannibalization'],
      benefits: ['Higher conversion rates from visitors landing on native-currency, native-language pages', 'Clean regional reporting segmented by country and language intent', 'Scalable template architecture ready for future market launches', 'Consistent global brand positioning paired with local search relevance'],
      workingProcess: [
        { title: 'Global Market Prioritization', detail: 'Evaluate regional search demand and localization complexity.' },
        { title: 'URL & Hreflang Blueprint', detail: 'Design scalable routing rules and automated XML hreflang sitemaps.' },
        { title: 'Native Keyword Transcreation', detail: 'Map local terminology rather than machine-translated direct equivalents.' },
        { title: 'Regional Search Rollout', detail: 'Validate country-level indexing and SERP positioning post-launch.' },
      ],
      growthStages: seoStages('Multi-Market Localization', 'Deploying hreflang governance, regional subfolders, and native-intent search copy.'),
      growthChartCaption: 'Illustrative International Expansion Trajectory',
      relatedSlugs: ['technical-seo', 'keyword-research', 'seo-reporting-analytics'],
    },
    {
      id: 'seo-6', slug: 'ecommerce-seo', name: 'E-commerce SEO', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'ShoppingBag',
      shortDescription: 'Category taxonomy engineering, faceted navigation control, product schema, and buyer-intent organic revenue.',
      overview: 'E-commerce catalogs often suffer from crawl bloat caused by filters, out-of-stock SKUs, and thin manufacturer descriptions. We engineer scalable category hierarchies and rich product schema that capture high-intent shoppers.',
      objectives: ['Control faceted navigation parameters so filters never waste crawl budget', 'Optimize high-margin collection and category pages for commercial head terms', 'Deploy Product, Offer, Review, and Breadcrumb structured data', 'Build editorial buying guides that feed qualified traffic into product pages'],
      benefits: ['Reduced dependency on rising paid shopping CPCs for core product lines', 'Rich SERP snippets displaying pricing, availability, and ratings', 'Clean handling of seasonal inventory and discontinued SKUs without losing equity', 'Higher organic revenue per category through strategic internal merchandising'],
      workingProcess: [
        { title: 'Catalog & Facet Audit', detail: 'Identify index bloat, duplicate variant URLs, and category depth bottlenecks.' },
        { title: 'Taxonomy & Filter Rules', detail: 'Define indexable high-demand filter combinations versus canonicalized parameters.' },
        { title: 'Template & Schema Rollout', detail: 'Upgrade product/category templates with unique copy blocks and JSON-LD.' },
        { title: 'Merchandising Growth Loop', detail: 'Connect buying guides and seasonal hubs directly to top-margin collections.' },
      ],
      growthStages: seoStages('Catalog Optimization', 'Structuring faceted navigation, category hierarchies, and product schema.'),
      growthChartCaption: 'Illustrative E-commerce Organic Trajectory',
      relatedSlugs: ['technical-seo', 'conversion-optimization', 'google-ads-management'],
    },
    {
      id: 'seo-7', slug: 'keyword-research', name: 'Keyword Research', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Search',
      shortDescription: 'Intent-driven topic clustering, commercial opportunity scoring, and buyer-journey search mapping.',
      overview: 'Effective Keyword Research goes far beyond raw search volume. We uncover the exact questions, comparisons, and commercial modifiers your ideal buyers use at every decision stage, organizing them into an actionable content roadmap.',
      objectives: ['Separate high-converting commercial queries from low-intent informational traffic', 'Cluster semantically related keywords to prevent page-versus-page cannibalization', 'Spot underserved long-tail and zero-volume buyer questions competitors overlook', 'Map every topic cluster directly to funnel stage and target landing format'],
      benefits: ['Editorial and ad teams focus effort strictly on topics with business value', 'Clear topical authority map guiding months of coordinated publishing', 'Lower wasted content spend on saturated, unwinnable vanity keywords', 'Shared intelligence usable across SEO, Google Ads, and YouTube strategy'],
      workingProcess: [
        { title: 'Seed & Persona Extraction', detail: 'Gather sales call language, support tickets, and core product categories.' },
        { title: 'SERP & Difficulty Clustering', detail: 'Group keywords by live SERP overlap to confirm single vs separate pages.' },
        { title: 'Commercial Priority Scoring', detail: 'Rank clusters by business fit, ranking feasibility, and funnel intent.' },
        { title: 'Roadmap Handoff', detail: 'Deliver structured briefs ready for writers, UX designers, and paid teams.' },
      ],
      growthStages: seoStages('Topic Clustering', 'Mapping buyer-journey intent clusters and commercial opportunity priorities.'),
      growthChartCaption: 'Illustrative Keyword Opportunity Trajectory',
      relatedSlugs: ['competitor-analysis', 'content-optimization', 'on-page-seo'],
    },
    {
      id: 'seo-8', slug: 'competitor-analysis', name: 'Competitor Analysis', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Compass',
      shortDescription: 'Reverse-engineering rival organic funnels, link acquisition velocity, and SERP share-of-voice.',
      overview: 'Understanding why competitors rank—and where their strategies are fragile—accelerates your own roadmap. We dissect rival content hubs, backlink sources, SERP features, and messaging gaps to highlight your fastest strategic wins.',
      objectives: ['Identify high-value keywords where competitors rank with thin or outdated pages', 'Analyze rival backlink profiles to uncover replicable editorial opportunities', 'Benchmark content formats, UX depth, and conversion hooks winning the SERP', 'Track emerging challengers before they erode your brand’s market share'],
      benefits: ['Eliminate guesswork by learning from proven demand in your category', 'Spot uncontested topical niches for rapid initial authority', 'Clear executive visibility into your share of voice versus top industry peers', 'Actionable counter-positioning briefs for both organic and paid teams'],
      workingProcess: [
        { title: 'SERP Cohort Selection', detail: 'Separate true search competitors from offline business rivals.' },
        { title: 'Content & Link Gap Extraction', detail: 'Compare ranking pages, topic breadth, and referring domain quality.' },
        { title: 'Weakness & Opportunity Synthesis', detail: 'Highlight outdated rival assets ripe for superior 10x replacement.' },
        { title: 'Quarterly Share-of-Voice Review', detail: 'Track relative visibility gains across core commercial categories.' },
      ],
      growthStages: seoStages('Competitive Benchmarking', 'Dissecting rival SERP gaps, link velocity, and underserved buyer topics.'),
      growthChartCaption: 'Illustrative Share-of-Voice Trajectory',
      relatedSlugs: ['keyword-research', 'seo-audits', 'off-page-seo'],
    },
    {
      id: 'seo-9', slug: 'seo-audits', name: 'SEO Audits', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'ClipboardCheck',
      shortDescription: 'Comprehensive technical, on-page, UX, and authority diagnostics distilled into a prioritized execution plan.',
      overview: 'An SEO Audit should never be an automated 200-page PDF filled with trivial warnings. We conduct manual, human-led inspections across crawlability, content quality, link health, and conversion paths to deliver a clear 90-day fix sequence.',
      objectives: ['Uncover hidden technical blockers suppressing organic crawl and indexation', 'Evaluate content thinness, cannibalization, and E-E-A-T trust signals', 'Assess mobile usability, page speed, and internal PageRank distribution', 'Rank every finding by expected business impact versus engineering effort'],
      benefits: ['Clarity on exactly what is holding organic growth back right now', 'Developer-friendly specifications that minimize back-and-forth engineering time', 'Prevention of costly traffic drops ahead of platform or domain migrations', 'Honest baseline documentation to measure every subsequent sprint against'],
      workingProcess: [
        { title: 'Data & Analytics Ingestion', detail: 'Review Search Console, analytics, crawl exports, and CMS configuration.' },
        { title: 'Manual Forensic Inspection', detail: 'Test templates, mobile rendering, structured data, and indexation edge cases.' },
        { title: 'Impact-Effort Matrix', detail: 'Sequence quick wins alongside foundational structural improvements.' },
        { title: 'Executive Walkthrough', detail: 'Present findings live to marketing and engineering stakeholders.' },
      ],
      growthStages: seoStages('Forensic Diagnostics', 'Prioritizing high-impact technical, content, and authority remediations.'),
      growthChartCaption: 'Illustrative Post-Audit Recovery Trajectory',
      relatedSlugs: ['technical-seo', 'on-page-seo', 'seo-reporting-analytics'],
    },
    {
      id: 'seo-10', slug: 'link-building', name: 'Link Building', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'Link2',
      shortDescription: 'Relevant, editorially earned backlinks from vetted industry publications, data studies, and resource pages.',
      overview: 'Backlinks remain one of search engines’ strongest corroborating trust signals—when earned through genuine editorial merit. We run targeted outreach campaigns grounded in useful assets, original commentary, and relevant industry relationships.',
      objectives: ['Build contextual links from topically aligned, real-traffic publications', 'Maintain natural anchor-text distribution and clean link velocity', 'Direct authority toward key commercial hubs and pillar guides', 'Avoid paid link farms, PBNs, and automated spam tactics completely'],
      benefits: ['Stronger domain credibility supporting faster ranking for newly published pages', 'Durable authority profile resilient to search engine spam updates', 'Referral visitors arriving from trusted industry contexts', 'Compounding competitive moat that takes rivals years to replicate'],
      workingProcess: [
        { title: 'Target Page & Anchor Strategy', detail: 'Identify priority URLs needing external authority reinforcement.' },
        { title: 'Vetted Prospecting', detail: 'Filter candidate sites by organic traffic health, editorial standards, and relevance.' },
        { title: 'Personalized Pitching', detail: 'Reach editors with genuinely valuable insights, quotes, or research assets.' },
        { title: 'Live Link Verification', detail: 'Monitor placement indexation, rel attributes, and page-level authority lift.' },
      ],
      growthStages: seoStages('Editorial Outreach', 'Securing relevant, natural backlinks from vetted industry publications.'),
      growthChartCaption: 'Illustrative Link Authority Trajectory',
      relatedSlugs: ['off-page-seo', 'guest-posting', 'backlink-building'],
    },
    {
      id: 'seo-11', slug: 'content-optimization', name: 'Content Optimization', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'SlidersHorizontal',
      shortDescription: 'Refreshing decaying pages, deepening topical coverage, and upgrading UX to reclaim and expand rankings.',
      overview: 'Often your fastest growth sits inside articles and service pages already indexed on pages two and three. Content Optimization systematically refreshes outdated statistics, closes semantic gaps, and sharpens readability to unlock stalled traffic.',
      objectives: ['Identify decaying or plateaued URLs with strong historical impressions', 'Expand semantic depth to answer follow-up questions readers expect', 'Improve scannability with concise summaries, comparison tables, and visuals', 'Align refreshed copy with modern search and AI citation formatting'],
      benefits: ['Faster ROI than authoring net-new content from zero domain history', 'Preserved and strengthened URL equity across evergreen guides', 'Higher reader engagement and stronger mid-article conversion clicks', 'Clean editorial standard maintained across your entire content library'],
      workingProcess: [
        { title: 'Content Decay Audit', detail: 'Flag URLs losing impressions or sitting just outside top-five positions.' },
        { title: 'SERP Evolution Review', detail: 'Inspect what formats and angles search engines reward today.' },
        { title: 'Structural & Copy Upgrade', detail: 'Update facts, tighten prose, refine headings, and add internal links.' },
        { title: 'Re-Index & Lift Tracking', detail: 'Submit updated URLs and track position and CTR progression.' },
      ],
      growthStages: seoStages('Editorial Refresh', 'Upgrading existing assets with deeper entity coverage and clearer structure.'),
      growthChartCaption: 'Illustrative Content Refresh Trajectory',
      relatedSlugs: ['on-page-seo', 'blog-marketing', 'content-marketing'],
    },
    {
      id: 'seo-12', slug: 'seo-reporting-analytics', name: 'SEO Reporting & Analytics', categoryId: 'seo', categoryName: 'Search Engine Optimization', iconName: 'BarChart3',
      shortDescription: 'Transparent GA4, Search Console, and pipeline attribution dashboards built around business outcomes.',
      overview: 'Data without context creates noise. Our SEO Reporting & Analytics framework connects Search Console query movement, GA4 engagement, and CRM lead quality into clear executive narratives so you always know what moved and why.',
      objectives: ['Track non-branded vs branded organic traffic and conversion contribution', 'Eliminate broken conversion tags, duplicate events, and attribution blind spots', 'Segment performance by page template, funnel stage, and geographic market', 'Deliver concise commentary tying completed work directly to upcoming priorities'],
      benefits: ['Confident budget decisions backed by clean, verifiable first-party metrics', 'Zero vanity-metric fluff—clear visibility into qualified leads and revenue signals', 'Early detection of seasonal shifts, algorithm updates, or technical anomalies', 'Alignment between marketing leadership, content teams, and executives'],
      workingProcess: [
        { title: 'Tracking & Tag Audit', detail: 'Verify GA4 events, Search Console properties, and form/call tracking.' },
        { title: 'KPI Taxonomy Design', detail: 'Define leading and lagging metrics specific to your business model.' },
        { title: 'Custom Looker / Dashboard Build', detail: 'Assemble clean visual reporting segmented by channel and market.' },
        { title: 'Monthly Strategic Reviews', detail: 'Walk through insights, learnings, and next-month priorities together.' },
      ],
      growthStages: seoStages('Attribution Modeling', 'Connecting organic impressions and clicks to qualified pipeline conversions.'),
      growthChartCaption: 'Illustrative Attribution Clarity Trajectory',
      relatedSlugs: ['seo-audits', 'conversion-optimization', 'technical-seo'],
    },
    {
      id: 'social-1', slug: 'social-media-management', name: 'Social Media Management', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'Share2',
      shortDescription: 'End-to-end daily publishing, channel stewardship, creative coordination, and consistent multi-platform execution.',
      overview: 'Consistent, high-craft social presence builds familiarity long before a buyer enters an active purchase cycle. We handle day-to-day scheduling, format adaptation, visual cohesion, and active channel care across LinkedIn, Instagram, X, YouTube, and TikTok.',
      objectives: ['Maintain a reliable publishing cadence tailored to each network’s algorithm', 'Adapt core brand narratives into native carousels, short video, and text threads', 'Keep profiles, highlights, and pinned conversion paths current and cohesive', 'Coordinate closely with product launches, seasonal campaigns, and PR moments'],
      benefits: ['Reclaimed leadership hours while maintaining an unmistakably human brand voice', 'Unified visual quality and messaging discipline across every active channel', 'Faster response to timely industry conversations and emerging trends', 'Steady top-of-mind recall among buyers, partners, and prospective talent'],
      workingProcess: [
        { title: 'Channel Audit & Setup', detail: 'Refine bios, visual templates, link routing, and platform permissions.' },
        { title: 'Monthly Production Sprint', detail: 'Batch-create copy, motion hooks, and graphics for single-click approval.' },
        { title: 'Native Publishing & Formatting', detail: 'Deploy posts natively with platform-specific hooks and alt-text.' },
        { title: 'Weekly Pulse & Iteration', detail: 'Adjust format mix based on saves, shares, and profile clicks.' },
      ],
      growthStages: socialStages('Publishing', 'Producing platform-native posts, carousels, and short-form video assets.'),
      growthChartCaption: 'Illustrative Social Presence Trajectory',
      relatedSlugs: ['social-media-strategy', 'content-planning', 'community-management'],
    },
    {
      id: 'social-2', slug: 'social-media-strategy', name: 'Social Media Strategy', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'Target',
      shortDescription: 'Channel selection, audience positioning, content pillar architecture, and organic-to-paid amplification playbooks.',
      overview: 'Posting everywhere without a strategic thesis drains creative energy. Our Social Media Strategy defines which channels truly matter for your buyers, what distinctive angles your brand owns, and how attention flows into measurable demand.',
      objectives: ['Match platform focus directly to where your ideal buyers research and engage', 'Establish 3–5 repeatable editorial pillars balancing expertise, proof, and culture', 'Define tone-of-voice guardrails and creator/executive participation workflows', 'Bridge organic social momentum with retargeting and email capture funnels'],
      benefits: ['Focused creative effort instead of spreading teams thin across low-fit networks', 'Distinctive positioning that stands apart from generic industry templates', 'Clear alignment between social KPIs and broader business pipeline goals', 'Repeatable playbook any internal or agency contributor can execute cleanly'],
      workingProcess: [
        { title: 'Audience & Channel Audit', detail: 'Analyze where target buyers congregate and what formats earn attention.' },
        { title: 'Pillar & Voice Architecture', detail: 'Codify content themes, hook frameworks, and brand storytelling rules.' },
        { title: 'Funnel & Distribution Map', detail: 'Connect organic posts with lead magnets, DMs, and paid amplification.' },
        { title: '90-Day Rollout Playbook', detail: 'Deliver actionable sprint plans, benchmarks, and testing hypotheses.' },
      ],
      growthStages: socialStages('Strategic Distribution', 'Translating positioning pillars into focused, high-retention editorial formats.'),
      growthChartCaption: 'Illustrative Strategic Reach Trajectory',
      relatedSlugs: ['social-media-branding', 'content-planning', 'social-media-analytics'],
    },
    {
      id: 'social-3', slug: 'content-planning', name: 'Content Planning', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'CalendarDays',
      shortDescription: 'Structured editorial calendars, campaign arcs, seasonal hooks, and multi-format production workflows.',
      overview: 'Great creative execution depends on thoughtful planning. We organize cohesive monthly and quarterly content calendars balancing educational insights, product spotlights, founder viewpoints, and community proof—so your channels never scramble for what to post next.',
      objectives: ['Balance educational, analytical, narrative, and conversion-oriented posts', 'Align social publishing with product releases, webinars, and seasonal peaks', 'Build efficient content repurposing chains from flagship articles and videos', 'Provide transparent approval workflows well ahead of publish dates'],
      benefits: ['Zero last-minute publishing gaps or reactive off-brand posts', 'Maximum mileage extracted from every research piece, interview, or video shoot', 'Clear visibility across marketing, sales, and leadership teams', 'Higher creative consistency that compounds audience recognition'],
      workingProcess: [
        { title: 'Campaign & Milestone Mapping', detail: 'Plot key launches, industry events, and quarterly priorities.' },
        { title: 'Topic & Hook Ideation', detail: 'Draft specific post concepts tailored to each channel’s strengths.' },
        { title: 'Asset Briefs & Scheduling', detail: 'Coordinate copy, design, and video deliverables in a unified calendar.' },
        { title: 'Retrospective Calibration', detail: 'Retire low-resonance series and double down on top-performing pillars.' },
      ],
      growthStages: socialStages('Calendar Execution', 'Coordinating structured editorial arcs, repurposing loops, and timely hooks.'),
      growthChartCaption: 'Illustrative Cadence & Reach Trajectory',
      relatedSlugs: ['social-media-management', 'content-marketing', 'social-media-strategy'],
    },
    {
      id: 'social-4', slug: 'social-media-branding', name: 'Social Media Branding', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'Palette',
      shortDescription: 'Cohesive visual design systems, feed architecture, motion templates, and unmistakable brand recognition.',
      overview: 'In fast-moving feeds, visual recognition happens before a single word is read. Social Media Branding crafts a signature visual language—typography systems, carousel grids, video lower-thirds, and profile aesthetics—that makes your brand immediately recognizable.',
      objectives: ['Translate core brand identity into flexible, thumb-stopping social templates', 'Unify cover imagery, highlight icons, profile headers, and video framing', 'Establish high-contrast readability optimized for mobile viewing', 'Create modular Figma/motion kits for rapid ongoing content production'],
      benefits: ['Immediate visual authority that elevates perceived product and service quality', 'Faster creative turnaround using battle-tested modular templates', 'Consistent look and feel across organic posts and paid social creatives', 'Higher save and share rates driven by clean editorial presentation'],
      workingProcess: [
        { title: 'Visual Audit & Moodboarding', detail: 'Evaluate current feed cohesion against category leaders.' },
        { title: 'Template & Motion System', detail: 'Design adaptable carousel, quote, data-card, and reel frame systems.' },
        { title: 'Profile & Cover Overhaul', detail: 'Refresh headers, avatars, and bio architecture across every network.' },
        { title: 'Brand Kit Handover', detail: 'Document typography, spacing, and color rules for consistent execution.' },
      ],
      growthStages: socialStages('Visual Publishing', 'Designing signature feed templates, motion frames, and mobile-first layouts.'),
      growthChartCaption: 'Illustrative Brand Recall Trajectory',
      relatedSlugs: ['social-media-strategy', 'social-media-management', 'brand-authority-development'],
    },
    {
      id: 'social-5', slug: 'community-management', name: 'Community Management', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'MessagesSquare',
      shortDescription: 'Thoughtful audience engagement, conversation stewardship, DM triage, and brand advocacy building.',
      overview: 'Algorithms reward dialogue, and buyers trust brands that listen. Community Management transforms passive comment sections into vibrant, responsive touchpoints—nurturing advocates, answering product questions promptly, and surfacing real customer feedback.',
      objectives: ['Respond thoughtfully to comments, mentions, and direct messages with brand warmth', 'Proactively engage in relevant industry threads and partner conversations', 'Escalate support requests or qualified sales inquiries to internal teams cleanly', 'Encourage user-generated discussions, polls, and peer-to-peer interaction'],
      benefits: ['Stronger early post momentum through active conversation in the first hour', 'Higher customer loyalty and authentic social proof visible to new visitors', 'Rich qualitative insights pulled directly from unfiltered audience questions', 'Protected brand reputation through calm, constructive moderation'],
      workingProcess: [
        { title: 'Voice & Escalation Matrix', detail: 'Define response tone, FAQs, and routing rules for leads or support.' },
        { title: 'Daily Inbox & Mention Sweep', detail: 'Monitor comments, tags, and DMs across active social profiles.' },
        { title: 'Outbound Ecosystem Engagement', detail: 'Contribute insightful commentary on partner and industry posts.' },
        { title: 'Sentiment & Insight Digest', detail: 'Summarize recurring audience themes for product and content teams.' },
      ],
      growthStages: socialStages('Active Dialogue', 'Crafting conversation-first posts and responsive community engagement loops.'),
      growthChartCaption: 'Illustrative Community Engagement Trajectory',
      relatedSlugs: ['social-media-management', 'social-media-analytics', 'brand-authority-development'],
    },
    {
      id: 'social-6', slug: 'social-media-analytics', name: 'Social Media Analytics', categoryId: 'social-media', categoryName: 'Social Media Marketing', iconName: 'Activity',
      shortDescription: 'Format-level retention analysis, engagement quality metrics, and social-to-website attribution reporting.',
      overview: 'Impressions alone rarely tell the full story. Social Media Analytics isolates which hooks retain attention, which topics drive saves and shares, and how social touchpoints assist website conversions and branded search demand.',
      objectives: ['Evaluate content performance by format, topic pillar, and hook pattern', 'Track high-intent actions including profile clicks, link taps, saves, and DMs', 'Connect UTM-tagged social campaigns to GA4 conversion paths', 'Deliver clear creative recommendations rather than raw spreadsheet exports'],
      benefits: ['Smarter creative decisions backed by audience retention evidence', 'Elimination of underperforming formats that consume production hours', 'Clear proof of how social activity supports broader pipeline velocity', 'Benchmarked growth tracking across every active social network'],
      workingProcess: [
        { title: 'UTM & Attribution Setup', detail: 'Standardize link tagging across bios, posts, and creator mentions.' },
        { title: 'Pillar & Format Tagging', detail: 'Categorize every post to spot structural winners objectively.' },
        { title: 'Retention & Funnel Analysis', detail: 'Examine video watch curves, carousel drop-off, and click intent.' },
        { title: 'Monthly Creative Playbook', detail: 'Translate analytical findings into concrete next-month creative tests.' },
      ],
      growthStages: socialStages('Signal Measurement', 'Instrumenting UTMs, content pillar tagging, and retention benchmarks.'),
      growthChartCaption: 'Illustrative Engagement Efficiency Trajectory',
      relatedSlugs: ['social-media-strategy', 'seo-reporting-analytics', 'meta-ads-management'],
    },
    {
      id: 'paid-1', slug: 'google-ads-management', name: 'Google Ads Management', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'MousePointerClick',
      shortDescription: 'High-intent Search, Shopping, and Performance Max campaigns engineered for qualified pipeline and clean ROAS.',
      overview: 'Google Ads captures buyers at the exact moment they search for a solution. We structure granular, intent-segmented campaigns with disciplined negative keyword hygiene, compelling ad extensions, and server-verified conversion tracking.',
      objectives: ['Capture high-intent commercial searches without overpaying on broad irrelevant queries', 'Separate branded protection from non-branded customer acquisition cleanly', 'Align bidding strategies (tCPA / tROAS) with verified CRM lead quality', 'Continuously test responsive search copy and landing-page relevance'],
      benefits: ['Immediate, controllable visibility on high-value buyer keywords', 'Reduced wasted ad spend via proactive negative keyword sculpting', 'Clear unit economics connecting click cost to qualified opportunities', 'Actionable search-term intelligence that also informs organic SEO priorities'],
      workingProcess: [
        { title: 'Account & Tracking Audit', detail: 'Eliminate duplicate conversions, auto-apply traps, and broad match leaks.' },
        { title: 'Intent-Segmented Architecture', detail: 'Group campaigns around product margins, intent levels, and regions.' },
        { title: 'Ad Creative & Extension Build', detail: 'Write message-matched headlines, sitelinks, and structured snippets.' },
        { title: 'Weekly Bid & Query Tuning', detail: 'Prune waste, reallocate budget to winners, and scale proven ad groups.' },
      ],
      growthStages: adsStages('Ad Launch', 'Deploying intent-grouped search and shopping campaigns with strict negative lists.'),
      growthChartCaption: 'Illustrative Paid Search Efficiency Trajectory',
      relatedSlugs: ['ppc-campaign-management', 'conversion-optimization', 'remarketing'],
    },
    {
      id: 'paid-2', slug: 'meta-ads-management', name: 'Meta Ads Management', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'Layers',
      shortDescription: 'Full-funnel Facebook and Instagram paid social campaigns powered by structured creative testing and CAPI tracking.',
      overview: 'Modern Meta advertising is won through creative diversity and clean conversion signals. We pair thumb-stopping static, carousel, and UGC-style video variations with disciplined audience testing and Meta Conversions API hygiene.',
      objectives: ['Build full-funnel prospecting and retargeting architectures across Facebook and Instagram', 'Run systematic creative sprints testing hooks, angles, and social proof formats', 'Configure reliable Meta Pixel + Conversions API event deduplication', 'Balance acquisition scale against blended customer acquisition targets'],
      benefits: ['Consistent pipeline of net-new demand who weren’t yet searching on Google', 'Rapid creative learning loops preventing ad fatigue and rising frequency costs', 'Resilient attribution accuracy despite browser privacy restrictions', 'Cohesive creative alignment with your organic social brand identity'],
      workingProcess: [
        { title: 'Pixel & CAPI Verification', detail: 'Ensure accurate purchase, lead, and micro-event signal quality.' },
        { title: 'Creative Angle Matrix', detail: 'Develop distinct messaging hooks targeting key buyer pain points.' },
        { title: 'Structured Testing Sandbox', detail: 'Isolate creative tests before graduating winners into scaling campaigns.' },
        { title: 'ROAS & Fatigue Optimization', detail: 'Monitor thumb-stop rate, hold rate, and CPA to refresh creative proactively.' },
      ],
      growthStages: adsStages('Creative Launch', 'Testing diverse hook variations across prospecting and retargeting ad sets.'),
      growthChartCaption: 'Illustrative Paid Social Scaling Trajectory',
      relatedSlugs: ['remarketing', 'conversion-optimization', 'social-media-branding'],
    },
    {
      id: 'paid-3', slug: 'youtube-advertising', name: 'YouTube Advertising', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'PlayCircle',
      shortDescription: 'Skippable in-stream, Demand Gen, and mid-funnel video campaigns engineered for attention and action.',
      overview: 'YouTube combines the persuasive storytelling of video with Google’s search-intent targeting. We craft 5-second attention hooks, intent-based audience layers, and action-oriented video campaigns that build brand preference and drive direct conversions.',
      objectives: ['Capture attention in the critical first five seconds before the skip button appears', 'Target custom search-intent segments, in-market buyers, and channel placements', 'Run cost-efficient Demand Gen and Video Action formats tied to landing pages', 'Measure both direct conversions and view-through branded search lift'],
      benefits: ['High-trust brand storytelling that demonstrates product value visually', 'Cost-effective reach compared to saturated social auction feeds', 'Warm video viewer pools ready for cross-channel search and display remarketing', 'Stronger recall when buyers later evaluate competitors on search'],
      workingProcess: [
        { title: 'Video Script & Hook Architecture', detail: 'Structure opening hooks, problem framing, proof, and clear end-cards.' },
        { title: 'Intent & Placement Targeting', detail: 'Build custom intent audiences using high-converting search terms.' },
        { title: 'Campaign & Exclusions Setup', detail: 'Exclude low-quality placements and align bidding with view/action goals.' },
        { title: 'View-Rate & CPA Tuning', detail: 'Refine thumbnails, opening frames, and audience bids weekly.' },
      ],
      growthStages: adsStages('Video Delivery', 'Launching hook-driven in-stream and Demand Gen video placements.'),
      growthChartCaption: 'Illustrative Video Demand Trajectory',
      relatedSlugs: ['google-ads-management', 'remarketing', 'social-media-branding'],
    },
    {
      id: 'paid-4', slug: 'ppc-campaign-management', name: 'PPC Campaign Management', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'TrendingUp',
      shortDescription: 'Cross-channel pay-per-click budget orchestration across Google, Bing/Microsoft, and B2B search networks.',
      overview: 'PPC Campaign Management takes a holistic view across paid search ecosystems—coordinating Google Ads, Microsoft Advertising, and vertical-specific networks under unified pacing, landing testing, and lead-quality feedback.',
      objectives: ['Optimize cross-platform budget allocation toward the lowest marginal CPA', 'Extend proven Google Search winners onto Microsoft/Bing for incremental reach', 'Maintain strict daily spend pacing, anomaly alerts, and bid guardrails', 'Integrate offline CRM conversion uploads so bidding prioritizes closed revenue'],
      benefits: ['Smarter capital efficiency across multiple ad auctions simultaneously', 'Protection against single-platform CPC spikes through diversified search spend', 'Higher sales-accepted lead ratios via offline conversion feedback loops', 'Unified weekly pacing and performance reporting for finance and marketing'],
      workingProcess: [
        { title: 'Cross-Channel Spend Audit', detail: 'Compare marginal returns across search networks and campaign types.' },
        { title: 'Offline Conversion Wiring', detail: 'Pass CRM milestone signals back into ad platform bidding engines.' },
        { title: 'Unified Pacing & Bid Rules', detail: 'Balance branded defense, competitor conquesting, and core non-brand.' },
        { title: 'Continuous Yield Reallocation', detail: 'Shift daily budgets dynamically toward top-converting segments.' },
      ],
      growthStages: adsStages('Cross-Network Launch', 'Orchestrating unified search bids across Google and Microsoft ecosystems.'),
      growthChartCaption: 'Illustrative Cross-Channel PPC Trajectory',
      relatedSlugs: ['google-ads-management', 'conversion-optimization', 'seo-reporting-analytics'],
    },
    {
      id: 'paid-5', slug: 'remarketing', name: 'Remarketing', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'Repeat',
      shortDescription: 'Sequential cross-channel retargeting that re-engages high-intent visitors without ad fatigue.',
      overview: 'Most qualified buyers don’t convert on their very first visit. Thoughtful Remarketing segments visitors by pages viewed and recency—delivering helpful proof, case examples, and timely reminders rather than repetitive banner spam.',
      objectives: ['Segment audiences by funnel depth (pricing viewers vs casual blog readers)', 'Enforce strict frequency caps and conversion exclusions so buyers aren’t chased post-purchase', 'Sequence creative messages from social proof to objection handling and direct offers', 'Sync remarketing pools across Google Display, YouTube, and Meta'],
      benefits: ['Higher recovery rate on abandoned carts, forms, and high-intent sessions', 'Lower overall blended acquisition cost by maximizing existing traffic value', 'Respectful, non-intrusive ad frequency protecting brand perception', 'Shorter B2B and considered-purchase decision cycles'],
      workingProcess: [
        { title: 'Audience Window Mapping', detail: 'Build recency tiers (7-day, 30-day, 90-day) based on typical buying cycles.' },
        { title: 'Exclusion & Cap Hygiene', detail: 'Exclude converted customers, careers visitors, and low-intent bounces.' },
        { title: 'Sequential Creative Build', detail: 'Match ad angles to the exact barrier holding each segment back.' },
        { title: 'Frequency & Lift Review', detail: 'Balance reach against diminishing returns and direct conversion lift.' },
      ],
      growthStages: adsStages('Segmented Delivery', 'Serving frequency-capped, intent-tiered ads to prior high-intent visitors.'),
      growthChartCaption: 'Illustrative Remarketing Recovery Trajectory',
      relatedSlugs: ['meta-ads-management', 'google-ads-management', 'conversion-optimization'],
    },
    {
      id: 'paid-6', slug: 'conversion-optimization', name: 'Conversion Optimization', categoryId: 'paid-advertising', categoryName: 'Paid Advertising', iconName: 'Gauge',
      shortDescription: 'Landing page UX refinement, message matching, funnel diagnostics, and structured A/B experimentation.',
      overview: 'Driving traffic to a leaky landing page wastes both ad budget and SEO equity. Conversion Rate Optimization (CRO) diagnoses where prospects hesitate or drop off—combining behavioral analytics, sharper value propositions, and controlled experiments to lift completion rates.',
      objectives: ['Ensure strict message match between ad/search promise and landing page headline', 'Eliminate unnecessary form friction, slow scripts, and mobile layout obstacles', 'Run hypothesis-driven A/B tests on offers, social proof placement, and CTAs', 'Increase qualified conversion rate without compromising downstream lead quality'],
      benefits: ['Every existing marketing channel—SEO, Paid, Social, Email—becomes more profitable', 'Clearer understanding of buyer objections through structured funnel testing', 'Faster, cleaner user experiences on mobile and desktop viewports', 'Compounding conversion gains that permanently lower acquisition costs'],
      workingProcess: [
        { title: 'Funnel & Friction Audit', detail: 'Combine GA4 drop-off funnels, scroll depth, and form-field diagnostics.' },
        { title: 'Hypothesis Prioritization', detail: 'Score test ideas by traffic volume, visibility, and expected conversion impact.' },
        { title: 'Wireframe & Variant Build', detail: 'Craft clean, accessible test variations with fast rendering.' },
        { title: 'Statistical Evaluation', detail: 'Measure primary conversions plus downstream lead quality before shipping.' },
      ],
      growthStages: adsStages('Experiment Rollout', 'Deploying message-matched landing page variants and friction reductions.'),
      growthChartCaption: 'Illustrative Conversion Yield Trajectory',
      relatedSlugs: ['google-ads-management', 'meta-ads-management', 'ecommerce-seo'],
    },
    {
      id: 'ai-1', slug: 'aso-app-store-optimization', name: 'ASO – App Store Optimization', categoryId: 'search-ai', categoryName: 'Search & AI Optimization', iconName: 'Smartphone',
      shortDescription: 'App Store and Google Play keyword indexing, conversion-focused screenshots, and localization for organic installs.',
      overview: 'App Store Optimization turns store impressions into sustainable organic downloads. We optimize app titles, subtitles, keyword fields, visual screenshot storytelling, and rating prompts across Apple App Store and Google Play.',
      objectives: ['Rank for high-intent non-branded category searches inside iOS and Android stores', 'Increase store-listing conversion rate via clear visual value-proposition framing', 'Localize metadata and creative screenshots for priority international markets', 'Improve rating velocity and review sentiment safely within store guidelines'],
      benefits: ['Higher share of organic, zero-CPI app installs compounding over time', 'Better conversion efficiency for paid app install campaigns driving store traffic', 'Cleaner category positioning against entrenched mobile competitors', 'Localized store presence unlocking international download growth'],
      workingProcess: [
        { title: 'Store Metadata & Keyword Audit', detail: 'Map keyword difficulty, search volume, and competitor store positioning.' },
        { title: 'Title, Subtitle & Field Tuning', detail: 'Maximize indexed keyword coverage across iOS and Play Store algorithms.' },
        { title: 'Creative Screenshot Redesign', detail: 'Highlight core app workflows in crisp, scannable store gallery frames.' },
        { title: 'Experimentation & Release Loop', detail: 'Run Store Listing Experiments and track install-rate lift per update.' },
      ],
      growthStages: aiStages('Store Search Visibility', 'Structuring app titles, keyword fields, and conversion-ready visual galleries.'),
      growthChartCaption: 'Illustrative App Discovery Trajectory',
      relatedSlugs: ['international-seo', 'keyword-research', 'conversion-optimization'],
    },
    {
      id: 'ai-2', slug: 'geo-generative-engine-optimization', name: 'GEO – Generative Engine Optimization', categoryId: 'search-ai', categoryName: 'Search & AI Optimization', iconName: 'Sparkles',
      shortDescription: 'Entity clarity, verifiable citations, and structured knowledge architecture for AI answer engines.',
      overview: 'Buyers increasingly ask AI assistants and generative search summaries to compare vendors and recommend solutions. GEO prepares your brand’s digital footprint—structured claims, schema entities, and third-party corroboration—so generative models retrieve and cite you accurately.',
      objectives: ['Clarify brand entity definitions, product specs, and differentiators in structured prose', 'Publish quotable factual benchmarks, glossaries, and direct comparative answers', 'Deploy comprehensive Organization, Product, FAQ, and Author JSON-LD graphs', 'Strengthen third-party corroboration across trusted industry references'],
      benefits: ['Higher brand inclusion and accurate representation inside AI-generated answers', 'Protection against hallucinated or outdated competitor comparisons', 'Dual-benefit improvements that simultaneously strengthen classic organic SEO', 'Early category leadership as buyer discovery shifts toward conversational search'],
      workingProcess: [
        { title: 'AI Prompt & Citation Audit', detail: 'Test how major answer engines currently describe your brand and category.' },
        { title: 'Entity & Schema Structuring', detail: 'Align on-site definitions, structured data, and authoritative author bios.' },
        { title: 'Citation-Ready Content Build', detail: 'Author concise, evidence-backed sections designed for clean retrieval.' },
        { title: 'Third-Party Corroboration', detail: 'Expand mentions across reputable directories, journals, and comparisons.' },
      ],
      growthStages: aiStages('AI Search Visibility', 'Reinforcing structured entities, factual clarity, and Schema.org relationships.'),
      growthChartCaption: 'Illustrative Generative Citation Trajectory',
      relatedSlugs: ['ai-search-optimization', 'ai-visibility-strategy', 'technical-seo'],
    },
    {
      id: 'ai-3', slug: 'ai-search-optimization', name: 'AI Search Optimization', categoryId: 'search-ai', categoryName: 'Search & AI Optimization', iconName: 'Cpu',
      shortDescription: 'Optimizing web architecture, semantic passages, and crawl accessibility for AI Overviews and LLM retrieval.',
      overview: 'AI Search Optimization focuses on the technical and editorial mechanics that power AI Overviews and retrieval-augmented search engines. We ensure AI crawlers can cleanly parse your pages, extract accurate answers, and link users directly back to your site.',
      objectives: ['Audit AI crawler access rules, rendering clarity, and semantic HTML structure', 'Format key commercial and educational sections into scannable answer blocks', 'Align internal knowledge graphs so related concepts reinforce one another', 'Build compelling next-step hooks that turn AI overview citations into site visits'],
      benefits: ['Seamless visibility across hybrid traditional SERPs and AI summary panels', 'Clean machine-readable content with minimal parsing ambiguity', 'Higher-intent referral clicks from buyers validating deeper details', 'Future-ready content architecture built around semantic clarity'],
      workingProcess: [
        { title: 'Crawler & Parsing Audit', detail: 'Verify clean HTML rendering, semantic tags, and bot access permissions.' },
        { title: 'Passage-Level Restructuring', detail: 'Refine headings and opening summary sentences for retrieval precision.' },
        { title: 'Semantic Interlinking', detail: 'Connect pillar guides, glossaries, and product pages logically.' },
        { title: 'SERP Feature Monitoring', detail: 'Track AI Overview triggers and citation link stability across key queries.' },
      ],
      growthStages: aiStages('Retrieval Optimization', 'Structuring semantic HTML passages and clean knowledge-graph links.'),
      growthChartCaption: 'Illustrative AI Search Retrieval Trajectory',
      relatedSlugs: ['geo-generative-engine-optimization', 'technical-seo', 'content-optimization'],
    },
    {
      id: 'ai-4', slug: 'ai-visibility-strategy', name: 'AI Visibility Strategy', categoryId: 'search-ai', categoryName: 'Search & AI Optimization', iconName: 'Eye',
      shortDescription: 'Executive roadmap aligning SEO, digital PR, reviews, and structured data for multi-engine AI discovery.',
      overview: 'AI visibility is not a single tag—it is the result of consistent signals across your website, press coverage, community discussions, and review ecosystems. Our AI Visibility Strategy gives leadership a unified plan to own category recommendations.',
      objectives: ['Benchmark brand share-of-recommendation across major AI discovery platforms', 'Identify the external publications and review ecosystems AI models weight heavily', 'Prioritize cross-functional initiatives spanning content, PR, and technical SEO', 'Establish governance guidelines for publishing accurate, verifiable brand data'],
      benefits: ['Coordinated strategy replacing ad-hoc experiments across disconnected teams', 'Clear executive visibility into how conversational discovery impacts pipeline', 'Stronger brand narrative consistency across web, press, and AI summaries', 'Durable competitive advantage built on authentic authority rather than shortcuts'],
      workingProcess: [
        { title: 'Multi-Engine Discovery Audit', detail: 'Map brand sentiment, citations, and competitor share across buyer prompts.' },
        { title: 'Source-Weight Mapping', detail: 'Identify which third-party domains shape AI perceptions in your niche.' },
        { title: 'Cross-Channel Roadmap', detail: 'Unite editorial publishing, PR outreach, and structured site upgrades.' },
        { title: 'Quarterly Visibility Benchmarking', detail: 'Re-test priority prompt sets to verify compounding citation share.' },
      ],
      growthStages: aiStages('Multi-Engine Presence', 'Coordinating on-site entity clarity with external citation ecosystems.'),
      growthChartCaption: 'Illustrative AI Visibility Strategy Trajectory',
      relatedSlugs: ['geo-generative-engine-optimization', 'brand-authority-development', 'off-page-seo'],
    },
    {
      id: 'auth-1', slug: 'blog-marketing', name: 'Blog Marketing', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'BookOpen',
      shortDescription: 'Search-led editorial articles designed to educate buyers, earn organic traffic, and nurture commercial intent.',
      overview: 'A business blog should act as a compounding acquisition engine, not an isolated news feed. We plan, research, and author deeply structured blog articles that answer high-intent buyer questions and guide readers naturally toward your solutions.',
      objectives: ['Build topic clusters around real customer pain points and buying criteria', 'Write substantive, jargon-free articles with clear H1–H3 editorial structure', 'Integrate non-intrusive internal links and relevant next-step conversion offers', 'Repurpose flagship blog posts into social threads and newsletter assets'],
      benefits: ['Evergreen organic traffic asset that keeps working months after publication', 'Shorter sales cycles when prospects arrive already educated on your methodology', 'Stronger internal linking support for commercial product and service pages', 'Consistent demonstration of genuine subject-matter expertise'],
      workingProcess: [
        { title: 'Editorial Cluster Planning', detail: 'Select high-value informational and comparison topics aligned to services.' },
        { title: 'Expert Interviews & Briefs', detail: 'Capture real operational nuance rather than surface-level summaries.' },
        { title: 'SEO & Readability Drafting', detail: 'Craft structured prose with clean diagrams, tables, and examples.' },
        { title: 'Distribution & Refresh', detail: 'Share across channels and update top performers quarterly.' },
      ],
      growthStages: authorityStages('Editorial Publishing', 'Producing search-aligned flagship articles with internal commercial pathways.'),
      growthChartCaption: 'Illustrative Editorial Traffic Trajectory',
      relatedSlugs: ['content-marketing', 'content-optimization', 'on-page-seo'],
    },
    {
      id: 'auth-2', slug: 'content-marketing', name: 'Content Marketing', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'PenTool',
      shortDescription: 'Full-funnel editorial strategy spanning whitepapers, pillar guides, case frameworks, and multi-channel distribution.',
      overview: 'Content Marketing connects brand narrative with buyer utility across every stage of consideration. We design cohesive editorial programs—from deep industry playbooks to interactive resources—that attract, educate, and convert qualified audiences.',
      objectives: ['Align every content asset to a clear audience segment and funnel objective', 'Develop differentiated viewpoints backed by frameworks, workflows, and examples', 'Coordinate distribution across search, email, social, and sales enablement', 'Track assisted conversions and content engagement rather than pageviews alone'],
      benefits: ['Lower reliance on paid media to generate steady inbound demand', 'Sales teams equipped with credible educational resources for prospect follow-up', 'Distinctive editorial voice that builds long-term brand preference', 'Compounding library of evergreen assets supporting multiple channels'],
      workingProcess: [
        { title: 'Content & Funnel Audit', detail: 'Map existing assets against buyer questions at awareness, evaluation, and decision.' },
        { title: 'Flagship Asset Architecture', detail: 'Plan quarterly cornerstone guides, tools, and narrative series.' },
        { title: 'Production & Editorial QA', detail: 'Maintain strict accuracy, clarity, and visual craft across deliverables.' },
        { title: 'Multi-Channel Syndication', detail: 'Distribute across owned channels and measure pipeline contribution.' },
      ],
      growthStages: authorityStages('Full-Funnel Content', 'Publishing cornerstone guides, frameworks, and buyer-enablement assets.'),
      growthChartCaption: 'Illustrative Content Ecosystem Trajectory',
      relatedSlugs: ['blog-marketing', 'brand-authority-development', 'social-media-strategy'],
    },
    {
      id: 'auth-3', slug: 'guest-posting', name: 'Guest Posting', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'FileText',
      shortDescription: 'Strategic thought-leadership placement on vetted industry publications to build authority and contextual links.',
      overview: 'Guest Posting introduces your brand’s expertise to established industry audiences while earning natural editorial backlinks. We handle publication vetting, custom pitch angles, ghostwritten long-form articles, and placement verification.',
      objectives: ['Secure placements exclusively on legitimate, editorially curated industry sites', 'Deliver genuinely insightful articles editors are proud to publish for their readers', 'Place natural, contextually relevant citations back to helpful on-site resources', 'Expand executive visibility and referral traffic in adjacent market segments'],
      benefits: ['Dual return: authoritative backlinks for SEO plus direct referral readership', 'Elevated credibility when buyers research your leadership team or company name', 'Zero reliance on automated link networks or low-quality content mills', 'Consistent reinforcement of niche topical authority'],
      workingProcess: [
        { title: 'Publication Vetting', detail: 'Evaluate editorial quality, organic traffic health, and audience overlap.' },
        { title: 'Angle & Pitch Outreach', detail: 'Propose original, non-promotional topics tailored to each editor.' },
        { title: 'Thought-Leadership Drafting', detail: 'Write publication-grade articles reflecting authentic domain depth.' },
        { title: 'Placement & Link Audit', detail: 'Confirm live publication, indexing status, and referral metrics.' },
      ],
      growthStages: authorityStages('Content Placement', 'Publishing vetted guest articles on authoritative, audience-aligned journals.'),
      growthChartCaption: 'Illustrative Guest Placement Trajectory',
      relatedSlugs: ['link-building', 'article-publishing', 'off-page-seo'],
    },
    {
      id: 'auth-4', slug: 'article-publishing', name: 'Article Publishing', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'Newspaper',
      shortDescription: 'End-to-end editorial research, structured formatting, schema integration, and multi-platform article syndication.',
      overview: 'Consistent high-standard publishing requires rigorous editorial operations. Our Article Publishing service manages topic research, subject-matter drafting, clean typography and visual formatting, on-site CMS publishing, and post-publish syndication.',
      objectives: ['Maintain a reliable editorial pipeline from outline to formatted live article', 'Ensure clean HTML semantics, accessible image alt text, and Article schema', 'Cross-link newly published pieces cleanly into existing topic clusters', 'Syndicate summaries thoughtfully across LinkedIn articles, newsletters, and partners'],
      benefits: ['Publication-ready quality without bottlenecking internal marketing teams', 'Consistent semantic formatting maximizing both human readability and SEO value', 'Faster turnaround from strategic topic approval to live indexed URL', 'Cohesive editorial archive that strengthens brand credibility over time'],
      workingProcess: [
        { title: 'Brief & Fact-Check Prep', detail: 'Establish clear thesis, outline, and verified reference sources.' },
        { title: 'Editorial Writing & Editing', detail: 'Draft crisp, engaging long-form copy reviewed by senior editors.' },
        { title: 'Visual & CMS Formatting', detail: 'Configure headings, bespoke diagrams, metadata, and internal links.' },
        { title: 'Indexing & Syndication', detail: 'Verify search crawl and distribute highlights to owned channels.' },
      ],
      growthStages: authorityStages('Syndicated Publishing', 'Shipping cleanly formatted, schema-backed articles across owned and partner hubs.'),
      growthChartCaption: 'Illustrative Publishing Velocity Trajectory',
      relatedSlugs: ['blog-marketing', 'guest-posting', 'content-optimization'],
    },
    {
      id: 'auth-5', slug: 'backlink-building', name: 'Backlink Building', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'Anchor',
      shortDescription: 'Data-driven link acquisition through original studies, digital PR angles, and broken-link reclamation.',
      overview: 'Backlink Building earns durable third-party endorsements by giving writers and industry researchers genuinely useful material to reference. We combine original insights, digital PR outreach, and broken-link reclamation to strengthen your domain profile.',
      objectives: ['Acquire high-trust referring domains pointing to key guides and commercial pages', 'Reclaim lost equity from outdated external links and unlinked brand mentions', 'Develop cite-worthy industry resources, benchmarks, and visual explainers', 'Maintain clean anchor-text profiles aligned with strict search quality guidelines'],
      benefits: ['Measurable domain authority lift supporting site-wide organic competitiveness', 'Resilient link profile built around genuine editorial utility', 'Increased brand visibility across influential industry roundups and guides', 'Compounding organic reach across both classic and AI search engines'],
      workingProcess: [
        { title: 'Link Profile & Gap Analysis', detail: 'Evaluate current referring domain quality and anchor distribution.' },
        { title: 'Asset & Hook Engineering', detail: 'Create link-worthy data narratives or resource hubs worth citing.' },
        { title: 'Targeted Journalist & Editor Outreach', detail: 'Run personalized, respectful outreach to relevant publishers.' },
        { title: 'Retention & Authority Monitoring', detail: 'Track live links, domain quality, and target URL ranking response.' },
      ],
      growthStages: authorityStages('Link Acquisition', 'Securing durable editorial citations through data assets and PR outreach.'),
      growthChartCaption: 'Illustrative Backlink Profile Trajectory',
      relatedSlugs: ['link-building', 'off-page-seo', 'guest-posting'],
    },
    {
      id: 'auth-6', slug: 'brand-authority-development', name: 'Brand Authority Development', categoryId: 'content-authority', categoryName: 'Content & Authority Marketing', iconName: 'Award',
      shortDescription: 'Executive thought leadership, category narrative positioning, and multi-channel trust architecture.',
      overview: 'In crowded digital markets, buyers choose brands they recognize and trust before ever booking a call. Brand Authority Development unifies executive content, third-party press, authoritative site signals, and community reputation into unmistakable category leadership.',
      objectives: ['Articulate a sharp, defensible point of view that differentiates your brand', 'Build visible executive presence across industry podcasts, panels, and LinkedIn', 'Strengthen on-site E-E-A-T signals (author credentials, editorial standards, proof)', 'Align PR mentions, customer stories, and educational assets into one trust narrative'],
      benefits: ['Higher branded search volume and direct inbound inquiries', 'Improved conversion rates across paid and organic touchpoints due to pre-built trust', 'Stronger pricing power and shorter enterprise evaluation cycles', 'Cohesive reputation that reinforces both human buyers and AI recommendation engines'],
      workingProcess: [
        { title: 'Perception & E-E-A-T Audit', detail: 'Assess how buyers and search engines currently evaluate brand credibility.' },
        { title: 'Category Thesis Definition', detail: 'Craft core narrative pillars and executive thought-leadership angles.' },
        { title: 'Multi-Channel Proof Rollout', detail: 'Coordinate bylines, authoritative resources, and community appearances.' },
        { title: 'Brand Demand Tracking', detail: 'Monitor branded search trends, direct traffic, and citation share.' },
      ],
      growthStages: authorityStages('Authority Positioning', 'Aligning executive voice, third-party credibility, and E-E-A-T trust architecture.'),
      growthChartCaption: 'Illustrative Brand Authority Trajectory',
      relatedSlugs: ['ai-visibility-strategy', 'content-marketing', 'off-page-seo'],
    },
  ];

  const ABOUT_PILLARS = {
    mission: {
      label: 'Our Mission', icon: 'Compass',
      title: 'Replace fragmented tactics with measurable, honest growth systems.',
      body: 'Too many ambitious companies invest in isolated campaigns that never connect. Our mission is to unite technical search infrastructure, AI discovery, performance advertising, and authoritative storytelling under one accountable growth engine.',
      points: ['Align every channel around qualified leads and pipeline quality', 'Communicate clearly with zero vanity-metric jargon', 'Build durable digital assets that your business owns long term'],
    },
    vision: {
      label: 'Our Vision', icon: 'Eye',
      title: 'Help forward-thinking brands lead both classic search and AI discovery.',
      body: 'As buyer discovery evolves across search engines, social feeds, and generative AI assistants, our vision is to make clarity, credibility, and customer utility the decisive competitive advantage for growing organizations worldwide.',
      points: ['Seamless visibility across Google, social networks, app stores, and AI engines', 'Editorial standards that earn genuine human and algorithmic trust', 'Multi-market scalability without sacrificing local cultural nuance'],
    },
    approach: {
      label: 'Our Approach', icon: 'Layers',
      title: 'Research first, precision execution second, relentless iteration always.',
      body: 'Every engagement begins with forensic audits of your website, competitors, and buyer intent. Rather than guessing, we sequence technical quick wins alongside compounding editorial and paid acquisition sprints.',
      points: ['Deep commercial keyword and entity mapping before production begins', 'Message-matched creative and landing experiences for higher conversion yield', 'Transparent attribution loops feeding CRM quality back into campaigns'],
    },
    why: {
      label: 'Why Choose Us', icon: 'ShieldCheck',
      title: 'Senior-led strategy paired with 34 interconnected growth capabilities.',
      body: 'BeaconScale bridges the gap between boutique specialist insight and full-funnel execution. Your SEO architects, paid media strategists, and editorial teams operate from one shared blueprint.',
      points: ['Integrated 5-pillar execution across SEO, Social, Paid Ads, GEO/ASO, and PR', 'Clean, developer-ready technical specifications and accessible design thinking', 'Honest projections—never inflated guarantees or artificial metric padding'],
    },
  };

  const DEMO_AGENCY_METRICS = [
    { label: 'Specialized Services', value: 34, suffix: '', context: 'Across 5 integrated marketing disciplines' },
    { label: 'Core Growth Pillars', value: 5, suffix: '', context: 'SEO · Social · Paid · AI Search · Authority' },
    { label: 'Execution Blueprints', value: 6, suffix: ' Steps', context: 'Discover through Sustainable Scale' },
    { label: 'Sample Audit Turnaround', value: 48, suffix: 'h', context: 'Editable demo agency SLA target' },
  ];

  const HOW_WE_WORK_STEPS = [
    { number: '01', title: 'Discover', subtitle: 'Understand the business', description: 'We audit your current market position, revenue model, audience segments, and historical acquisition channels to establish an honest baseline.', deliverable: 'Discovery Brief & Channel Baseline' },
    { number: '02', title: 'Research', subtitle: 'Analyze competitors and opportunities', description: 'We map search demand, AI citation patterns, competitor ad messaging, and content gaps across every geography you serve.', deliverable: 'Competitive Opportunity Matrix' },
    { number: '03', title: 'Strategize', subtitle: 'Develop a growth strategy', description: 'We design a unified multi-channel roadmap aligning technical SEO, generative search visibility, paid media, and editorial authority.', deliverable: '90-Day Integrated Growth Roadmap' },
    { number: '04', title: 'Execute', subtitle: 'Implement marketing campaigns', description: 'Our specialists ship technical fixes, launch structured ad sets, publish authoritative content, and manage community touchpoints with precision.', deliverable: 'Live Campaigns & Technical Rollout' },
    { number: '05', title: 'Optimize', subtitle: 'Improve performance', description: 'We continuously refine landing experiences, keyword targeting, bid allocation, and creative hooks based on verified attribution signals.', deliverable: 'Bi-Weekly Optimization Sprints' },
    { number: '06', title: 'Scale', subtitle: 'Build sustainable growth', description: 'Winning playbooks are expanded into new markets, product lines, and high-authority publications to compound qualified demand over time.', deliverable: 'Multi-Market Expansion Playbook' },
  ];

  const SAMPLE_TESTIMONIALS = [
    {
      id: 'demo-1', initials: 'ER', clientName: 'Elena Rostova (Sample Profile)', role: 'VP of Marketing', company: 'Northstar Logistics Group (Demo Company)', industry: 'B2B Supply Chain', rating: 5,
      beforeContext: 'Fragmented regional sites and declining organic discovery', outcomeSummary: 'Unified technical SEO & regional content architecture',
      quote: 'This sample testimonial illustrates how an integrated technical SEO and international content roadmap helps multi-region B2B teams consolidate fragmented domains into a clear, measurable pipeline.',
    },
    {
      id: 'demo-2', initials: 'MK', clientName: 'Marcus Vance (Sample Profile)', role: 'Head of Digital Acquisition', company: 'Veridian Commerce (Demo Company)', industry: 'Direct-to-Consumer Retail', rating: 5,
      beforeContext: 'Rising cost per acquisition on paid social campaigns', outcomeSummary: 'Coordinated Google Shopping, Meta creative testing & landing CRO',
      quote: 'This sample placeholder demonstrates the workflow of pairing paid search intent capture with structured remarketing and landing-page conversion optimization to stabilize acquisition efficiency.',
    },
    {
      id: 'demo-3', initials: 'SL', clientName: 'Sora Takahashi (Sample Profile)', role: 'Founder & Managing Director', company: 'Kinetix Cloud Suite (Demo Company)', industry: 'B2B Software', rating: 5,
      beforeContext: 'Low visibility in emerging AI-generated search summaries', outcomeSummary: 'Structured entity optimization & editorial authority program',
      quote: 'This demo review showcases how Generative Engine Optimization (GEO), clean schema architecture, and selective digital PR work together to strengthen brand citations across modern search experiences.',
    },
    {
      id: 'demo-4', initials: 'AH', clientName: 'Amira Haddad (Sample Profile)', role: 'Director of Brand Growth', company: 'Lumina Wellness Studio (Demo Company)', industry: 'Health & Consumer Apps', rating: 5,
      beforeContext: 'Inconsistent app store discovery and social engagement', outcomeSummary: 'Aligned ASO metadata, short-form video strategy & community loops',
      quote: 'This sample testimonial models how cohesive App Store Optimization and intentional social content calendars create compounding visibility across organic search and social channels.',
    },
  ];

  const AGENCY_FAQS = [
    { id: 'services-provided', question: 'What services does the agency provide?', answer: 'BeaconScale provides 34 specialized services organized across five integrated pillars: Search Engine Optimization (12 technical, on-page, off-page, local, international, and e-commerce disciplines), Social Media Marketing, Paid Advertising (Google, Meta, YouTube, PPC, remarketing, and CRO), Search & AI Optimization (ASO and GEO), and Content & Authority Marketing (blogging, guest posting, and digital PR).', relatedServiceSlug: 'technical-seo', relatedServiceLabel: 'Explore SEO & Growth Services' },
    { id: 'how-seo-works', question: 'How does SEO work?', answer: 'Search Engine Optimization aligns three core pillars: technical crawlability and speed so search engines can index your site cleanly, intent-driven content and on-page semantics so pages directly answer user queries, and off-page authority signals such as relevant editorial backlinks that validate trustworthiness.', relatedServiceSlug: 'on-page-seo', relatedServiceLabel: 'View On-Page SEO Blueprint' },
    { id: 'what-is-geo', question: 'What is GEO?', answer: 'Generative Engine Optimization (GEO) is the practice of structuring your brand entities, factual citations, schema markup, and authoritative long-form content so AI answer engines—such as Google AI Overviews, Perplexity, and conversational assistants—accurately retrieve, trust, and cite your business.', relatedServiceSlug: 'geo-generative-engine-optimization', relatedServiceLabel: 'Explore GEO Optimization' },
    { id: 'what-is-aso', question: 'What is ASO?', answer: 'App Store Optimization (ASO) improves the visibility and conversion rate of mobile applications inside the Apple App Store and Google Play Store. It combines keyword-indexed app titles and descriptions, visual screenshot testing, rating velocity management, and localized store listings.', relatedServiceSlug: 'aso-app-store-optimization', relatedServiceLabel: 'Explore ASO Blueprint' },
    { id: 'seo-timeline', question: 'How long does SEO take?', answer: 'Timelines vary significantly based on domain history, technical debt, and market competition. Technical fixes and indexing improvements often show early movement within weeks, while compounding organic traffic and competitive keyword rankings typically require consistent execution across 3 to 9 months.', relatedServiceSlug: 'seo-audits', relatedServiceLabel: 'See SEO Audit Process' },
    { id: 'what-is-guest-posting', question: 'What is guest posting?', answer: 'Guest posting is a strategic editorial outreach process where subject-matter articles are authored and published on vetted, industry-relevant publications. Done ethically, it builds referral audiences, strengthens brand authority, and earns contextual backlinks that support organic rankings.', relatedServiceSlug: 'guest-posting', relatedServiceLabel: 'Explore Guest Posting' },
    { id: 'manage-google-ads', question: 'Do you manage Google Ads?', answer: 'Yes. We manage end-to-end Google Ads across Search, Performance Max, Shopping, Display, and YouTube—covering keyword architecture, negative keyword sculpting, conversion tracking hygiene, ad copy testing, and landing-page alignment.', relatedServiceSlug: 'google-ads-management', relatedServiceLabel: 'View Google Ads Management' },
    { id: 'provide-meta-ads', question: 'Do you provide Meta Ads?', answer: 'Yes. Our Meta Ads Management covers Facebook and Instagram full-funnel campaigns—prospecting, creative hook testing, catalog retargeting, server-side pixel/Conversions API hygiene, and structured ROAS reporting.', relatedServiceSlug: 'meta-ads-management', relatedServiceLabel: 'View Meta Ads Management' },
    { id: 'international-projects', question: 'Can you manage international projects?', answer: 'Yes. We structure multi-regional search architectures using hreflang governance, localized keyword intent research, region-specific paid media segmentation, and culturally adapted content calendars for brands operating across multiple countries and languages.', relatedServiceSlug: 'international-seo', relatedServiceLabel: 'Explore International SEO' },
    { id: 'measure-performance', question: 'How do you measure campaign performance?', answer: 'We evaluate campaigns around qualified pipeline outcomes rather than vanity impressions. Typical measurement frameworks pair GA4 conversion events, Search Console query share, CRM lead quality feedback, paid media cost-per-qualified-action, and AI citation tracking.', relatedServiceSlug: 'seo-reporting-analytics', relatedServiceLabel: 'See Reporting & Analytics' },
    { id: 'get-started', question: 'How can a business get started?', answer: 'Start by submitting your business details, website, and growth objectives through our Contact Inquiry form. In a real engagement, our strategists audit your existing channels before scheduling a discovery call to propose a tailored roadmap.' },
    { id: 'contact-agency', question: 'How can clients contact the agency?', answer: 'You can reach out directly through the dedicated Contact page or the inquiry section on the Home page. Please note that this static frontend showcase uses a documented demo submission handler so you can test the full validation and confirmation experience safely in your browser.' },
  ];

  /* ==========================================================================
     BLOG ARTICLES DATA (6 Complete Editorial Guides)
     ========================================================================== */
  const BLOG_ARTICLES = [
    {
      slug: 'complete-guide-to-seo-for-growing-businesses',
      title: 'The Complete Guide to SEO for Growing Businesses',
      category: 'Search Engine Optimization',
      excerpt: 'How ambitious companies align technical site health, commercial keyword intent, and editorial authority to build compounding organic acquisition.',
      readingTime: '5.8 min read',
      authorPlaceholder: 'BeaconScale Editorial Desk (Author Placeholder)',
      authorRolePlaceholder: 'Organic Search Strategy Practice',
      publishedDatePlaceholder: 'November 18, 2026 (Demo Date)',
      coverImage: './assets/images/blog_seo_foundation_1796193955163.jpg',
      coverAlt: 'Strategist desk with warm amber task lamp and search trajectory display',
      secondaryImage: './assets/images/about_agency_studio_1796193955105.jpg',
      secondaryAlt: 'Modern international strategy studio glass conference room at twilight',
      secondaryCaption: 'Cross-functional alignment between engineering, editorial, and analytics teams turns SEO into a durable pipeline channel.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['geo-vs-seo-future-of-ai-search-visibility', 'how-guest-posting-builds-website-authority', 'why-content-marketing-is-essential-for-long-term-growth'],
      blocks: [
        {
          id: 'why-organic-search-compounds', level: 2, heading: 'Why Organic Search Compounds Over Paid Campaigns',
          paragraphs: [
            'Paid advertising buys immediate visibility, yet traffic stops the moment daily budgets pause. Search Engine Optimization works differently: each technical fix, intent-aligned landing page, and credible backlink reinforces your domain’s standing for months and years to come.',
            'For growing businesses, the objective is never chasing abstract traffic totals. Sustainable SEO focuses on capturing high-intent commercial searches from buyers actively comparing solutions, vendors, and implementation approaches.',
          ],
        },
        {
          id: 'pillar-one-technical-foundation', level: 2, heading: 'Pillar 1: Building a Clean Technical Foundation',
          paragraphs: ['Before writing a single blog post or pitching an editor, search engines must be able to crawl, render, and index your core URLs effortlessly. Hidden technical friction silently suppresses even the strongest content.'],
          internalServiceLink: { slug: 'technical-seo', label: 'Technical SEO Services', context: 'Explore how we resolve crawl depth, rendering bottlenecks, and Core Web Vitals.' },
        },
        {
          id: 'crawl-budget-and-architecture', level: 3, heading: 'Crawl Architecture, Sitemaps, and Canonical Discipline',
          paragraphs: ['Flat, logical site hierarchies keep important service and product pages within three clicks of the homepage. Clean XML sitemaps, accurate canonical tags, and disciplined parameter rules prevent faceted filters or staging artifacts from diluting crawl efficiency.'],
          bulletPoints: [
            'Eliminate broken internal links and multi-hop 301 redirect chains.',
            'Consolidate duplicate regional or parameter URLs using self-referencing canonicals.',
            'Ensure primary navigation and critical copy render cleanly in initial HTML.',
          ],
        },
        {
          id: 'core-web-vitals-and-mobile-ux', level: 3, heading: 'Core Web Vitals and Mobile Responsiveness',
          paragraphs: ['Search engines evaluate real-world user experience through Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Compressing hero media, deferring non-critical scripts, and reserving image dimensions protect both rankings and conversion rates.'],
        },
        {
          id: 'pillar-two-intent-driven-research', level: 2, heading: 'Pillar 2: Mapping Search Intent Across the Buyer Journey',
          paragraphs: ['Modern keyword research groups queries by underlying buyer intent rather than chasing isolated high-volume terms. A searcher typing a broad definition expects a crisp guide, whereas a buyer comparing vendors expects transparent workflows and clear proof.'],
          internalServiceLink: { slug: 'keyword-research', label: 'Keyword Research Blueprint', context: 'See how intent clustering organizes topics into commercial and informational hubs.' },
        },
        {
          id: 'commercial-vs-informational-clusters', level: 3, heading: 'Separating Commercial Landing Pages from Editorial Guides',
          paragraphs: ['When a blog post and a service page target the exact same commercial keyword, they compete against each other in search results—a problem known as cannibalization. Assigning one distinct primary URL per intent cluster keeps relevance sharp and measurable.'],
        },
        {
          id: 'on-page-semantic-structure', level: 3, heading: 'On-Page Semantic Structure and Internal Linking',
          paragraphs: ['Descriptive H1–H3 headings, scannable comparison sections, and purposeful internal anchor text guide both human readers and search crawlers toward high-priority conversion pages.'],
          internalServiceLink: { slug: 'on-page-seo', label: 'On-Page SEO Optimization', context: 'Review our page-level heading, metadata, and internal linking workflow.' },
        },
        {
          id: 'pillar-three-authority-and-trust', level: 2, heading: 'Pillar 3: Earning External Authority and Brand Trust',
          paragraphs: ['When multiple companies publish competent guides on the same subject, search algorithms look for external corroboration. Editorial backlinks, brand mentions in industry publications, and authentic customer reviews demonstrate real-world credibility.'],
          internalServiceLink: { slug: 'off-page-seo', label: 'Off-Page SEO & Authority', context: 'Learn how vetted digital PR and editorial citations reinforce domain trust.' },
        },
        {
          id: 'local-and-international-expansion', level: 3, heading: 'Scaling Locally and Internationally Without Dilution',
          paragraphs: ['Service businesses serving specific cities benefit enormously from localized landing pages and verified Google Business Profiles, while global brands rely on strict hreflang governance and native market transcreation to rank cleanly across borders.'],
        },
        {
          id: 'measuring-seo-beyond-vanity-clicks', level: 2, heading: 'Measuring What Matters: Pipeline Over Vanity Impressions',
          paragraphs: ['Raw organic sessions can rise even while revenue stays flat if traffic lands on irrelevant topics. High-discipline teams segment non-branded organic conversions, assisted pipeline influence, and page-level engagement inside GA4 and Search Console.'],
          internalServiceLink: { slug: 'seo-reporting-analytics', label: 'SEO Reporting & Analytics', context: 'Discover how we tie organic visibility directly to qualified business inquiries.' },
        },
        {
          id: 'ninety-day-seo-roadmap', level: 3, heading: 'A Practical 90-Day Execution Sequence',
          paragraphs: ['Begin the first thirty days with a forensic SEO audit and tracking verification. Dedicate days thirty-one through sixty to technical remediation and upgrading existing commercial pages. Use the final thirty days to launch clustered editorial hubs and targeted outreach sprints.'],
        },
      ],
    },
    {
      slug: 'geo-vs-seo-future-of-ai-search-visibility',
      title: 'GEO vs SEO: The Future of AI Search Visibility',
      category: 'Search & AI Optimization',
      excerpt: 'Understanding how Generative Engine Optimization complements traditional SEO so your brand earns citations inside AI summaries and answer engines.',
      readingTime: '5.2 min read',
      authorPlaceholder: 'BeaconScale Research Unit (Author Placeholder)',
      authorRolePlaceholder: 'Search & AI Visibility Team',
      publishedDatePlaceholder: 'November 12, 2026 (Demo Date)',
      coverImage: './assets/images/blog_ai_search_1796193956246.jpg',
      coverAlt: 'Optical glass prisms refracting golden and cobalt light beams on dark stone',
      secondaryImage: './assets/images/hero_growth_backdrop_1796193953997.jpg',
      secondaryAlt: 'Abstract 3D golden and electric blue data streams in deep navy space',
      secondaryCaption: 'AI retrieval engines synthesize meaning from structured entities, clean HTML passages, and third-party consensus.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['complete-guide-to-seo-for-growing-businesses', 'why-content-marketing-is-essential-for-long-term-growth', 'how-guest-posting-builds-website-authority'],
      blocks: [
        {
          id: 'shift-from-blue-links-to-answers', level: 2, heading: 'The Shift From Ten Blue Links to Synthesized Answers',
          paragraphs: [
            'Buyers no longer rely exclusively on clicking through ten blue links to piece together vendor comparisons. Google AI Overviews, Perplexity, and conversational assistants synthesize multi-source briefings directly inside the search interface.',
            'This evolution does not make classic SEO obsolete—instead, it adds a retrieval and citation layer on top of traditional search foundations. Generative Engine Optimization (GEO) ensures your brand is accurately understood, trusted, and cited inside those synthesized answers.',
          ],
        },
        {
          id: 'how-traditional-seo-operates', level: 2, heading: 'How Traditional SEO Evaluates Relevance and Authority',
          paragraphs: ['Classic search engines crawl documents, index keywords and semantic entities, evaluate technical performance, and rank individual URLs based on relevance and backlink authority. Success is measured by SERP position and organic click-through rate.'],
          internalServiceLink: { slug: 'seo-audits', label: 'Forensic SEO Audits', context: 'Strong crawlability and indexing remain the prerequisite for AI retrieval.' },
        },
        {
          id: 'how-generative-engines-retrieve-brands', level: 2, heading: 'How Generative Engines Retrieve and Recommend Brands',
          paragraphs: ['Large language models paired with retrieval-augmented generation (RAG) break complex user prompts into sub-queries, scan high-ranking and authoritative passages, verify entity consensus across the web, and assemble a direct answer with cited sources.'],
          internalServiceLink: { slug: 'geo-generative-engine-optimization', label: 'GEO – Generative Engine Optimization', context: 'See our structured workflow for strengthening AI brand citations.' },
        },
        {
          id: 'entity-clarity-over-keyword-density', level: 3, heading: 'Why Entity Clarity Outperforms Keyword Repetition',
          paragraphs: ['Repeating a keyword twelve times on a page adds zero value to a generative model. Instead, AI systems look for unmistakable entity relationships: who your company serves, what distinct methodology you use, and how independent sources corroborate your claims.'],
        },
        {
          id: 'core-differences-geo-vs-seo', level: 2, heading: 'Key Differences Between SEO and GEO in Practice',
          paragraphs: ['While SEO optimizes a document to earn clicks on a results page, GEO optimizes information blocks, structured facts, and cross-web brand consensus to earn inclusion inside synthesized recommendations.'],
          bulletPoints: [
            'SEO prioritizes page-level rankings and click capture; GEO prioritizes passage clarity and brand citation share.',
            'SEO leans heavily on backlink equity; GEO weighs unlinked third-party brand mentions and review consensus alongside links.',
            'SEO rewards comprehensive topic depth; GEO also rewards concise, unambiguous opening definitions and structured comparisons.',
          ],
        },
        {
          id: 'structuring-content-for-ai-retrieval', level: 3, heading: 'Writing Citation-Ready Passages Without Sacrificing Voice',
          paragraphs: ['Begin key sections with a crisp one- or two-sentence answer before expanding into nuance. Use honest comparison tables, clear definitions, and verifiable examples rather than vague marketing superlatives.'],
          internalServiceLink: { slug: 'ai-search-optimization', label: 'AI Search Optimization', context: 'Explore passage-level structuring and technical crawler governance.' },
        },
        {
          id: 'schema-markup-and-knowledge-graphs', level: 3, heading: 'JSON-LD Schema and Machine-Readable Trust',
          paragraphs: ['Implementing connected Organization, Service, Article, Author, and FAQPage JSON-LD markup removes ambiguity for automated parsers, explicitly linking your brand to its leadership, services, and verified social profiles.'],
        },
        {
          id: 'role-of-third-party-corroboration', level: 2, heading: 'The Rising Importance of Third-Party Corroboration',
          paragraphs: ['An agency claiming to be reliable on its own homepage carries limited weight with an AI summarizer. When respected industry publications, software directories, and editorial articles echo the same positioning, model confidence climbs sharply.'],
          internalServiceLink: { slug: 'ai-visibility-strategy', label: 'AI Visibility Strategy', context: 'Align on-site schema with external press, reviews, and editorial authority.' },
        },
        {
          id: 'measuring-ai-visibility-realistically', level: 3, heading: 'Tracking Prompt Citations and Branded Discovery',
          paragraphs: ['Forward-looking teams monitor prompt-set inclusion across major AI search tools alongside branded search volume and high-intent referral sessions arriving from cited links.'],
        },
        {
          id: 'combining-seo-and-geo', level: 2, heading: 'Uniting SEO and GEO Into One Cohesive Roadmap',
          paragraphs: ['The smartest growth teams do not pit SEO against GEO. Clean technical architecture, authoritative editorial content, and respected external citations elevate both classic search rankings and next-generation AI discovery simultaneously.'],
        },
      ],
    },
    {
      slug: 'how-guest-posting-builds-website-authority',
      title: 'How Guest Posting Builds Website Authority',
      category: 'Content & Authority Marketing',
      excerpt: 'Why editorial guest contributions on vetted industry publications strengthen domain credibility, referral traffic, and executive trust.',
      readingTime: '4.8 min read',
      authorPlaceholder: 'BeaconScale Editorial Desk (Author Placeholder)',
      authorRolePlaceholder: 'Digital PR & Authority Team',
      publishedDatePlaceholder: 'November 05, 2026 (Demo Date)',
      coverImage: './assets/images/blog_editorial_publishing_1796193957008.jpg',
      coverAlt: 'Editorial workspace with dark notebook, brass pen, and warm golden sunlight',
      secondaryImage: './assets/images/blog_seo_foundation_1796193955163.jpg',
      secondaryAlt: 'Strategist desk analyzing organic authority curves in evening light',
      secondaryCaption: 'Thoughtful editorial outreach earns contextual placements that compound domain trust and referral readership.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['complete-guide-to-seo-for-growing-businesses', 'why-content-marketing-is-essential-for-long-term-growth', 'geo-vs-seo-future-of-ai-search-visibility'],
      blocks: [
        {
          id: 'beyond-transactional-link-swaps', level: 2, heading: 'Moving Beyond Transactional Link Swaps',
          paragraphs: [
            'Guest posting earned an uneven reputation years ago when low-effort marketers flooded generic blogs with thin, spun articles. Today’s search engines easily discount artificial link farms.',
            'When practiced as genuine editorial contribution—pairing subject-matter depth with respected industry publications—guest posting remains one of the cleanest, most durable ways to build website authority and brand recognition.',
          ],
        },
        {
          id: 'three-compounding-benefits', level: 2, heading: 'Three Compounding Returns of Strategic Guest Placement',
          paragraphs: ['Every high-standard placement delivers value across three distinct channels simultaneously rather than acting solely as an SEO tactic.'],
          internalServiceLink: { slug: 'guest-posting', label: 'Strategic Guest Posting', context: 'See how our vetted outreach and thought-leadership team secures placements.' },
        },
        {
          id: 'contextual-editorial-backlinks', level: 3, heading: '1. Contextual Editorial Backlinks',
          paragraphs: ['A relevant citation surrounded by well-researched industry prose signals topical endorsement to search crawlers. Unlike footer or sidebar links, contextual references inside authoritative articles pass meaningful relevance to your core guides.'],
        },
        {
          id: 'pre-warmed-referral-audiences', level: 3, heading: '2. Pre-Warmed Referral Readership',
          paragraphs: ['Readers discovering your insights inside a trade journal they already trust arrive on your site with far higher curiosity and credibility than cold banner clicks.'],
        },
        {
          id: 'executive-credibility-and-ai-mentions', level: 3, heading: '3. Executive Credibility and AI Brand Corroboration',
          paragraphs: ['Bylined articles authored by founders and department leads expand your brand’s footprint across third-party domains—creating exactly the external validation both enterprise buyers and generative AI engines look for.'],
        },
        {
          id: 'vetting-publications-properly', level: 2, heading: 'How to Vet Target Publications With Rigor',
          paragraphs: ['Ten placements on obscure, ad-cluttered sites accomplish less than two features in authentic niche journals with real subscribers. Disciplined vetting prevents wasted effort and protects domain health.'],
          bulletPoints: [
            'Verify steady organic search visibility and genuine editorial formatting.',
            'Check that outbound links point naturally to diverse, reputable sources rather than obvious paid inserts.',
            'Confirm clear audience overlap with the buyers you actually serve.',
          ],
          internalServiceLink: { slug: 'backlink-building', label: 'Backlink Building Standards', context: 'Explore our quality-first domain vetting and editorial link methodology.' },
        },
        {
          id: 'pitching-angles-editors-welcome', level: 2, heading: 'Crafting Pitch Angles Editors Actually Want to Publish',
          paragraphs: ['Editors reject generic pitches because they read like veiled sales brochures. Lead with counterintuitive operational lessons, practical step-by-step frameworks, or anonymized industry patterns that genuinely serve the host publication’s readers.'],
        },
        {
          id: 'anchoring-links-naturally', level: 3, heading: 'Natural Anchor Text and Destination Page Selection',
          paragraphs: ['Point contextual citations toward genuinely helpful deep-dive guides, calculators, or research pages rather than forcing exact-match commercial keywords to a homepage.'],
        },
        {
          id: 'integrating-guest-posts-into-pr', level: 2, heading: 'Amplifying Published Features Across Owned Channels',
          paragraphs: ['Once an article goes live, share key excerpts on LinkedIn, link to it from your press or resources hub, and equip sales teams with the published piece as third-party proof during buyer evaluations.'],
          internalServiceLink: { slug: 'brand-authority-development', label: 'Brand Authority Development', context: 'Turn third-party bylines into a unified executive trust engine.' },
        },
        {
          id: 'measuring-authority-growth', level: 3, heading: 'Evaluating Long-Term Authority Lift',
          paragraphs: ['Track referring domain diversity, target cluster keyword movement, referral session engagement, and branded search growth over consecutive quarters rather than expecting overnight spikes from a single article.'],
        },
      ],
    },
    {
      slug: 'google-ads-vs-meta-ads-which-strategy-should-you-choose',
      title: 'Google Ads vs Meta Ads: Which Strategy Should You Choose?',
      category: 'Paid Advertising',
      excerpt: 'A practical breakdown of intent capture versus demand creation—and how ambitious brands orchestrate both paid ecosystems.',
      readingTime: '6.0 min read',
      authorPlaceholder: 'BeaconScale Performance Team (Author Placeholder)',
      authorRolePlaceholder: 'Paid Media Acquisition Practice',
      publishedDatePlaceholder: 'October 28, 2026 (Demo Date)',
      coverImage: './assets/images/blog_media_campaigns_1796193956640.jpg',
      coverAlt: 'Creative media production studio with dual monitors and warm tungsten lighting',
      secondaryImage: './assets/images/blog_ai_search_1796193956246.jpg',
      secondaryAlt: 'Precision glass prisms illustrating split channel demand and intent signals',
      secondaryCaption: 'Pairing active search intent capture with visual social demand generation creates resilient paid acquisition.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['social-media-marketing-strategies-that-generate-leads', 'complete-guide-to-seo-for-growing-businesses', 'why-content-marketing-is-essential-for-long-term-growth'],
      blocks: [
        {
          id: 'intent-capture-vs-demand-generation', level: 2, heading: 'Intent Capture vs Demand Generation: The Core Distinction',
          paragraphs: [
            'Debating Google Ads against Meta Ads is rarely about which platform is objectively better—it is about where your buyers sit in their awareness cycle. Google captures existing demand; Meta creates and shapes new demand.',
            'Understanding that psychological distinction keeps budgets focused where they convert most efficiently instead of forcing one channel to behave like the other.',
          ],
        },
        {
          id: 'when-google-ads-leads', level: 2, heading: 'Where Google Ads Excels: High-Intent Search Capture',
          paragraphs: ['When prospects already know they have an urgent problem—searching for specific services, software categories, or local providers—Google Search and Shopping intercept active buying momentum.'],
          internalServiceLink: { slug: 'google-ads-management', label: 'Google Ads Management', context: 'Explore intent-segmented Search, Shopping, and Performance Max structures.' },
        },
        {
          id: 'managing-cpc-competition-on-google', level: 3, heading: 'Navigating Competitive CPCs Through Quality and Negatives',
          paragraphs: ['Because search intent is valuable, cost-per-click can be steep in mature industries. Tight ad-group relevance, proactive negative keyword sculpting, and fast message-matched landing pages protect acquisition efficiency.'],
        },
        {
          id: 'when-meta-ads-leads', level: 2, heading: 'Where Meta Ads Excels: Visual Storytelling and New Demand',
          paragraphs: ['Nobody logs onto Instagram or Facebook actively searching for an enterprise workflow tool or a niche consumer product. Meta succeeds by interrupting passive scrolling with resonant creative hooks that spark curiosity and desire.'],
          internalServiceLink: { slug: 'meta-ads-management', label: 'Meta Ads Management', context: 'See how structured creative testing and CAPI tracking scale paid social.' },
        },
        {
          id: 'creative-as-the-primary-targeting-lever', level: 3, heading: 'Why Creative Diversity Drives Modern Meta Performance',
          paragraphs: ['As ad platforms rely increasingly on algorithmic delivery, your video hooks, comparison carousels, and customer proof visuals do the heavy lifting of calling out the right buyer persona.'],
        },
        {
          id: 'decision-framework-by-business-model', level: 2, heading: 'Choosing Your Starting Channel by Business Model',
          paragraphs: ['If your budget allows only one primary channel at launch, align your choice with existing market awareness and purchase urgency.'],
          bulletPoints: [
            'High-urgency services, B2B niches with clear search terms, and emergency repairs usually start with Google Search.',
            'Visual consumer brands, novel products people do not yet know to search for, and lifestyle offers often gain faster traction on Meta.',
            'High-ticket B2B and e-commerce catalogs perform strongest when both channels share remarketing signals.',
          ],
        },
        {
          id: 'landing-page-alignment-matters-most', level: 3, heading: 'Landing Page Alignment: The Hidden Multiplier for Both',
          paragraphs: ['Even flawless ad targeting fails if visitors land on slow, unfocused homepages. Dedicated landing pages mirroring the exact ad headline and offering friction-free next steps lift return across both platforms.'],
          internalServiceLink: { slug: 'conversion-optimization', label: 'Conversion Rate Optimization', context: 'Turn more paid clicks into qualified leads through structured landing testing.' },
        },
        {
          id: 'orchestrating-full-funnel-synergy', level: 2, heading: 'How Google and Meta Amplify Each Other Together',
          paragraphs: ['Prospects introduced to your brand through a compelling Meta video frequently search your company name on Google days later. Conversely, visitors clicking a high-intent Google ad who do not convert immediately can be nurtured via sequential Meta and YouTube remarketing.'],
          internalServiceLink: { slug: 'remarketing', label: 'Cross-Channel Remarketing', context: 'Coordinate frequency-capped follow-up touchpoints across search and social.' },
        },
        {
          id: 'attribution-and-blended-roas', level: 3, heading: 'Evaluating Blended Acquisition Efficiency Honestly',
          paragraphs: ['Platform dashboards naturally claim overlapping credit for the same conversion. Pairing clean UTM hygiene with blended Marketing Efficiency Ratio (MER) and CRM lead quality ensures budgets scale profitably.'],
        },
        {
          id: 'practical-budget-allocation-playbook', level: 2, heading: 'A Balanced Budget Allocation Starting Point',
          paragraphs: ['Capture immediate bottom-of-funnel search demand first to establish predictable cash flow, dedicate a focused testing budget to Meta creative discovery, and reserve 15–20% for disciplined cross-channel remarketing.'],
        },
      ],
    },
    {
      slug: 'social-media-marketing-strategies-that-generate-leads',
      title: 'Social Media Marketing Strategies That Generate Leads',
      category: 'Social Media Marketing',
      excerpt: 'Moving beyond vanity likes: how structured content pillars, executive voices, and frictionless funnel handoffs turn social attention into inbound pipeline.',
      readingTime: '4.6 min read',
      authorPlaceholder: 'BeaconScale Brand Studio (Author Placeholder)',
      authorRolePlaceholder: 'Social Media & Community Practice',
      publishedDatePlaceholder: 'October 19, 2026 (Demo Date)',
      coverImage: './assets/images/about_agency_studio_1796193955105.jpg',
      coverAlt: 'Creative growth agency studio interior with collaborative strategy teams',
      secondaryImage: './assets/images/blog_media_campaigns_1796193956640.jpg',
      secondaryAlt: 'Media production workstation crafting social video and campaign visuals',
      secondaryCaption: 'Intentional social programs pair distinctive visual storytelling with clear, low-friction paths to engage further.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['google-ads-vs-meta-ads-which-strategy-should-you-choose', 'why-content-marketing-is-essential-for-long-term-growth', 'how-guest-posting-builds-website-authority'],
      blocks: [
        {
          id: 'why-likes-rarely-equal-pipeline', level: 2, heading: 'Why Passive Likes Rarely Translate Into Pipeline',
          paragraphs: [
            'Many companies maintain active social profiles yet struggle to trace a single qualified inquiry back to them. Broad motivational quotes and generic product announcements generate polite likes while failing to establish commercial trust.',
            'Lead-generating social media treats every channel as an ongoing dialogue with specific buyers—demonstrating how you solve real problems before ever asking for a meeting.',
          ],
        },
        {
          id: 'pillar-architecture-for-commercial-trust', level: 2, heading: 'Designing Content Pillars Around Buyer Questions',
          paragraphs: ['Sustainable calendars balance four complementary content pillars rather than repeating promotional offers every day.'],
          internalServiceLink: { slug: 'social-media-strategy', label: 'Social Media Strategy', context: 'Discover how we align platform pillars with buyer research habits.' },
        },
        {
          id: 'teardowns-frameworks-and-proof', level: 3, heading: 'Tactical Breakdowns, Frameworks, and Operational Proof',
          paragraphs: ['Carousel walkthroughs, short-form screen recordings, and behind-the-scenes process breakdowns earn saves and shares—the two strongest algorithmic distribution signals across LinkedIn and Instagram.'],
          bulletPoints: [
            'Educational teardowns showing how complex problems are diagnosed.',
            'Before-and-after workflow comparisons grounded in realistic context.',
            'Concise buyer myth-busting posts addressing common sales objections.',
          ],
        },
        {
          id: 'humanizing-the-brand-through-leadership', level: 3, heading: 'Pairing Company Channels With Executive Voices',
          paragraphs: ['Audiences connect more readily with real strategists and founders than faceless corporate logos. Coordinating executive commentary alongside polished brand channels multiplies organic reach and warmth.'],
        },
        {
          id: 'visual-cohesion-and-hook-craft', level: 2, heading: 'Visual Cohesion and the First Two Seconds',
          paragraphs: ['High-contrast typography, clean mobile-first framing, and an unmistakable visual palette stop fast scrollers long enough for your argument to land.'],
          internalServiceLink: { slug: 'social-media-branding', label: 'Social Media Branding', context: 'Explore modular template systems built for immediate feed recognition.' },
        },
        {
          id: 'community-dialogue-and-dm-workflows', level: 2, heading: 'Turning Comment Threads Into Warm Conversations',
          paragraphs: ['The comment section is often where buying interest surfaces first. Thoughtful replies, follow-up resource offers, and respectful DM conversations move curious readers smoothly toward discovery calls without pushy scripts.'],
          internalServiceLink: { slug: 'community-management', label: 'Community Management', context: 'Learn how responsive dialogue nurtures audience trust and inbound inquiries.' },
        },
        {
          id: 'frictionless-bio-and-landing-handoffs', level: 3, heading: 'Building Frictionless Profile-to-Site Handoffs',
          paragraphs: ['Ensure profile links point directly to focused next-step pages—such as a practical diagnostic checklist, interactive calculator, or streamlined inquiry form—rather than forcing visitors to hunt through generic menus.'],
        },
        {
          id: 'consistent-planning-without-burnout', level: 2, heading: 'Sustainable Content Planning and Repurposing',
          paragraphs: ['Rather than inventing ideas daily from scratch, repurpose every flagship blog guide, webinar, or client question into multiple native social assets planned weeks ahead.'],
          internalServiceLink: { slug: 'content-planning', label: 'Content Planning Workflows', context: 'See how structured editorial calendars eliminate last-minute publishing gaps.' },
        },
        {
          id: 'measuring-saves-clicks-and-assisted-leads', level: 3, heading: 'Measuring Saves, Profile Actions, and Assisted Conversions',
          paragraphs: ['Track saves, shares, UTM-tagged profile clicks, and self-reported "How did you hear about us?" responses on inquiry forms to capture dark-social influence accurately.'],
          internalServiceLink: { slug: 'social-media-analytics', label: 'Social Media Analytics', context: 'Connect creative hook performance directly to website lead signals.' },
        },
        {
          id: 'combining-organic-momentum-with-paid-boosts', level: 2, heading: 'Amplifying Organic Winners With Targeted Paid Reach',
          paragraphs: ['Once an organic breakdown proves high engagement among your core audience, putting modest paid distribution behind that exact post turns validated creative into a predictable lead magnet.'],
        },
      ],
    },
    {
      slug: 'why-content-marketing-is-essential-for-long-term-growth',
      title: 'Why Content Marketing Is Essential for Long-Term Growth',
      category: 'Content & Authority Marketing',
      excerpt: 'How evergreen editorial ecosystems lower blended acquisition costs, empower sales teams, and build defensible market authority.',
      readingTime: '5.5 min read',
      authorPlaceholder: 'BeaconScale Strategy Group (Author Placeholder)',
      authorRolePlaceholder: 'Content & Editorial Architecture',
      publishedDatePlaceholder: 'October 09, 2026 (Demo Date)',
      coverImage: './assets/images/hero_growth_backdrop_1796193953997.jpg',
      coverAlt: 'Interlocking golden and cobalt light ribbons symbolizing compounding content growth',
      secondaryImage: './assets/images/blog_editorial_publishing_1796193957008.jpg',
      secondaryAlt: 'Art director desk with editorial notebook and brass pen in warm afternoon light',
      secondaryCaption: 'Well-structured editorial libraries work simultaneously across SEO, AI discovery, social distribution, and sales enablement.',
      insertSecondaryAfterIndex: 4,
      relatedSlugs: ['complete-guide-to-seo-for-growing-businesses', 'geo-vs-seo-future-of-ai-search-visibility', 'how-guest-posting-builds-website-authority'],
      blocks: [
        {
          id: 'rising-cost-of-rented-attention', level: 2, heading: 'The Rising Cost of Rented Attention',
          paragraphs: [
            'Across nearly every digital ad auction, customer acquisition costs have climbed as more competitors bid for the same finite buyer attention. Businesses relying solely on paid media remain exposed to every auction spike and platform policy shift.',
            'Content marketing builds an owned editorial asset—one that attracts, educates, and pre-qualifies prospects around the clock while steadily reducing blended acquisition costs.',
          ],
        },
        {
          id: 'content-as-an-owned-compounding-asset', level: 2, heading: 'Why Content Compounds Across Multiple Channels',
          paragraphs: ['Unlike single-use ad creatives that fatigue within weeks, deeply researched guides and operational frameworks stay relevant for years when periodically refreshed.'],
          internalServiceLink: { slug: 'content-marketing', label: 'Content Marketing Architecture', context: 'Explore full-funnel editorial systems engineered for compounding demand.' },
        },
        {
          id: 'fueling-seo-and-ai-discovery-together', level: 3, heading: 'Fueling Both Classic SEO and Generative AI Citations',
          paragraphs: ['Original frameworks, transparent methodologies, and structured topic hubs give both traditional search crawlers and generative AI answer engines substantive material to index and recommend.'],
        },
        {
          id: 'shortening-complex-sales-cycles', level: 3, heading: 'Educating Buyers Before the First Discovery Call',
          paragraphs: ['When prospects read three thoughtful articles explaining your methodology before submitting an inquiry, discovery conversations shift away from basic credentials toward implementation fit and timeline.'],
        },
        {
          id: 'building-an-editorial-moat', level: 2, heading: 'Creating Content That Generic Templates Cannot Replicate',
          paragraphs: ['Surface-level summaries no longer stand out in crowded feeds. Lasting authority comes from publishing insights grounded in real operational experience, nuanced trade-offs, and clear visual diagrams.'],
          bulletPoints: [
            'Document real decision criteria buyers face when evaluating vendors.',
            'Publish honest comparisons acknowledging where different approaches fit best.',
            'Pair strong prose with clear diagrams, checklists, and actionable next steps.',
          ],
        },
        {
          id: 'blog-marketing-hub-and-spoke', level: 3, heading: 'The Hub-and-Spoke Editorial Model',
          paragraphs: ['Organize articles into interconnected topic clusters anchored around comprehensive pillar pages. Clean internal links guide readers naturally from broad education into specific service blueprints.'],
          internalServiceLink: { slug: 'blog-marketing', label: 'Blog Marketing Programs', context: 'See how structured blog clusters reinforce commercial landing pages.' },
        },
        {
          id: 'refreshing-evergreen-assets', level: 2, heading: 'Protecting ROI Through Periodic Content Optimization',
          paragraphs: ['Publishing new articles is only half the equation. Auditing existing posts every six to twelve months to update statistics, sharpen headings, and expand thin sections preserves rankings and unlocks fresh traffic.'],
          internalServiceLink: { slug: 'content-optimization', label: 'Content Optimization Sprints', context: 'Unlock stalled organic traffic from existing pages without starting from scratch.' },
        },
        {
          id: 'distributing-one-idea-everywhere', level: 3, heading: 'Distributing Each Flagship Piece Across Five Touchpoints',
          paragraphs: ['One deeply researched article can fuel a LinkedIn executive thread, an Instagram carousel, a client newsletter insight, a short explainer clip, and an internal sales follow-up asset.'],
          internalServiceLink: { slug: 'article-publishing', label: 'Article Publishing & Syndication', context: 'Learn how disciplined publishing operations maximize reach per research hour.' },
        },
        {
          id: 'measuring-long-term-content-impact', level: 2, heading: 'Measuring Long-Term Content Return Without Short-Term Bias',
          paragraphs: ['Evaluate content programs across both leading indicators—organic non-branded impressions, scroll depth, and newsletter signups—and lagging outcomes such as assisted conversions and reduced paid-click dependency.'],
        },
        {
          id: 'starting-sustainably', level: 3, heading: 'Consistency Over Volume: Starting Sustainably',
          paragraphs: ['Two genuinely authoritative, well-structured articles per month outperform twenty rushed filler posts. Commit to an editorial standard your team can uphold month after month, and let quality compound.'],
        },
      ],
    },
  ];

  /* ==========================================================================
     APPLICATION STATE & HASH ROUTING
     ========================================================================== */
  const state = {
    route: { name: 'home' },
    aboutPillar: 'mission',
    selectedServiceCategory: 'seo',
    serviceSearchQuery: '',
    flippedServiceIds: new Set(),
    activeGrowthStageIndex: 0,
    activeWorkStepIndex: 0,
    testimonialIndex: 0,
    openFaqId: AGENCY_FAQS[0].id,
    blogFilterCategory: 'All',
    mobileMenuOpen: false,
    mobileServicesOpen: false,
    contact: {
      values: {
        fullName: '', email: '', phone: '', businessName: '',
        websiteUrl: '', facebookPage: '', industry: '',
        selectedServices: [], aboutBusiness: '', growthGoals: '',
      },
      errors: {},
      isSubmitting: false,
      submittedSnapshot: null,
    },
  };

  function routeToHash(route) {
    switch (route.name) {
      case 'home': return '#home';
      case 'about': return '#about';
      case 'services': return route.category ? `#services/${route.category}` : '#services';
      case 'service-detail': return `#service/${route.slug}`;
      case 'blog': return '#blog';
      case 'blog-detail': return `#blog/${route.slug}`;
      case 'faqs': return '#faqs';
      case 'contact': return '#contact';
      case 'privacy': return '#privacy-policy';
      case 'terms': return '#terms';
      case 'cookies': return '#cookies';
      default: return '#home';
    }
  }

  function hashToRoute(hash) {
    const clean = (hash || '').replace(/^#/, '');
    if (!clean || clean === 'home') return { name: 'home' };
    if (clean === 'about') return { name: 'about' };
    if (clean === 'services') return { name: 'services' };
    if (clean.startsWith('services/')) return { name: 'services', category: clean.replace('services/', '') };
    if (clean.startsWith('service/')) return { name: 'service-detail', slug: clean.replace('service/', '') };
    if (clean === 'blog') return { name: 'blog' };
    if (clean.startsWith('blog/')) return { name: 'blog-detail', slug: clean.replace('blog/', '') };
    if (clean === 'faqs') return { name: 'faqs' };
    if (clean === 'contact') return { name: 'contact' };
    if (clean === 'privacy-policy') return { name: 'privacy' };
    if (clean === 'terms') return { name: 'terms' };
    if (clean === 'cookies') return { name: 'cookies' };
    return { name: 'home' };
  }

  function navigateTo(nextRoute, scrollTop = true) {
    state.route = nextRoute;
    state.mobileMenuOpen = false;
    state.activeGrowthStageIndex = 0;

    if (nextRoute.name === 'services') {
      state.selectedServiceCategory = nextRoute.category || 'all';
    } else if (nextRoute.name === 'home') {
      state.selectedServiceCategory = 'seo';
    }

    if (nextRoute.name === 'contact' && nextRoute.preselectedService) {
      if (!state.contact.values.selectedServices.includes(nextRoute.preselectedService)) {
        state.contact.values.selectedServices.push(nextRoute.preselectedService);
      }
      state.contact.submittedSnapshot = null;
    }

    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    renderApp();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  /* ==========================================================================
     INTERACTIVE SVG AREA CHART BUILDER (Pure SVG + Hover Tooltips)
     ========================================================================== */
  function buildAreaPath(points, baseLineY) {
    if (!points.length) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return `${d} L ${points[points.length - 1].x} ${baseLineY} L ${points[0].x} ${baseLineY} Z`;
  }

  function buildLinePath(points) {
    if (!points.length) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }

  function renderInteractiveChart({ id, data, primaryKey, secondaryKey, primaryLabel, secondaryLabel, height = 180 }) {
    const w = 520;
    const h = height;
    const padL = 36;
    const padR = 18;
    const padT = 16;
    const padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const baseY = padT + plotH;

    const toCoords = (key) =>
      data.map((d, i) => {
        const x = data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW;
        const y = padT + (1 - Math.max(0, Math.min(100, d[key])) / 100) * plotH;
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), label: d.label, val: d[key] };
      });

    const pPts = toCoords(primaryKey);
    const sPts = toCoords(secondaryKey);

    return `
      <div class="svg-chart-wrap" data-chart-id="${id}">
        <div class="svg-chart-tooltip" id="tooltip-${id}"></div>
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:${h}px;overflow:visible;" role="img" aria-label="${escapeHtml(primaryLabel)} vs ${escapeHtml(secondaryLabel)}">
          <defs>
            <linearGradient id="grad-p-${id}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stop-color="#FF923D" stop-opacity="0.38" />
              <stop offset="95%" stop-color="#FF923D" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="grad-s-${id}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stop-color="#2583E8" stop-opacity="0.26" />
              <stop offset="95%" stop-color="#2583E8" stop-opacity="0" />
            </linearGradient>
          </defs>

          ${[0, 25, 50, 75, 100].map((tick) => {
            const y = (padT + (1 - tick / 100) * plotH).toFixed(1);
            return `
              <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(99,179,237,0.12)" stroke-dasharray="3 3" />
              <text x="${padL - 8}" y="${Number(y) + 3}" text-anchor="end" fill="#63B3ED" font-size="10" font-family="JetBrains Mono, monospace">${tick}</text>
            `;
          }).join('')}

          <path d="${buildAreaPath(sPts, baseY)}" fill="url(#grad-s-${id})" />
          <path d="${buildLinePath(sPts)}" fill="none" stroke="#63B3ED" stroke-width="2" />

          <path d="${buildAreaPath(pPts, baseY)}" fill="url(#grad-p-${id})" />
          <path d="${buildLinePath(pPts)}" fill="none" stroke="#FF923D" stroke-width="2.5" />

          ${pPts.map((pt, i) => `
            <text x="${pt.x}" y="${h - 6}" text-anchor="middle" fill="#63B3ED" font-size="10" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(pt.label)}</text>
            <circle cx="${sPts[i].x}" cy="${sPts[i].y}" r="3.5" fill="#071629" stroke="#63B3ED" stroke-width="2" />
            <circle cx="${pt.x}" cy="${pt.y}" r="4.5" fill="#071629" stroke="#FF923D" stroke-width="2.2" />
            <rect
              x="${pt.x - 22}" y="${padT}" width="44" height="${plotH}"
              fill="transparent"
              style="cursor:pointer"
              data-chart-hover="${id}"
              data-point-label="${escapeHtml(pt.label)}"
              data-p-label="${escapeHtml(primaryLabel)}"
              data-p-val="${pt.val}"
              data-s-label="${escapeHtml(secondaryLabel)}"
              data-s-val="${sPts[i].val}"
              data-pt-x="${(pt.x / w) * 100}"
              data-pt-y="${(pt.y / h) * 100}"
            />
          `).join('')}
        </svg>
      </div>
    `;
  }

  /* ==========================================================================
     HEADER & FOOTER RENDERERS
     ========================================================================== */
  function isNavActive(target) {
    const r = state.route.name;
    if (target === 'services') return r === 'services' || r === 'service-detail';
    if (target === 'blog') return r === 'blog' || r === 'blog-detail';
    return r === target;
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    header.classList.toggle('is-menu-open', state.mobileMenuOpen);

    const navItems = [
      { id: 'home', label: 'Home', route: { name: 'home' } },
      { id: 'about', label: 'About Us', route: { name: 'about' } },
    ];

    const trailingNav = [
      { id: 'blog', label: 'Blog', route: { name: 'blog' } },
      { id: 'faqs', label: 'FAQs', route: { name: 'faqs' } },
      { id: 'contact', label: 'Contact', route: { name: 'contact' } },
    ];

    header.innerHTML = `
      <div class="container nav-bar-inner">
        <a href="#home" data-route="home" aria-label="BeaconScale Home">
          ${renderBrandLogo('sm', true)}
        </a>

        <nav aria-label="Primary Navigation" class="nav-links">
          ${navItems.map((item) => `
            <button type="button" class="nav-link ${isNavActive(item.id) ? 'is-active' : ''}" data-route="${item.id}">
              ${item.label}
            </button>
          `).join('')}

          <div class="nav-dropdown-wrap" id="services-dropdown-wrap">
            <button type="button" class="nav-link ${isNavActive('services') ? 'is-active' : ''}" id="services-dropdown-btn" aria-expanded="false">
              <span>Services</span>
              ${icon('ChevronDown', 15)}
            </button>
            <div class="nav-dropdown-panel">
              <div class="nav-dropdown-card">
                <div class="nav-dropdown-head">
                  <div>
                    <p class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF">34 Integrated Growth Capabilities</p>
                    <p style="font-size:0.75rem;color:#63B3ED">Explore interactive blueprints and growth visualizations</p>
                  </div>
                  <button type="button" class="btn-link-gold" style="font-size:0.75rem" data-route="services">
                    <span>View All Services</span>
                    ${icon('ArrowRight', 14)}
                  </button>
                </div>
                <div class="nav-dropdown-grid">
                  ${SERVICE_CATEGORIES.map((cat) => {
                    const preview = SERVICES.filter((s) => s.categoryId === cat.id).slice(0, 3);
                    return `
                      <div class="nav-dropdown-cat">
                        <button type="button" class="nav-dropdown-cat-btn" data-route="services" data-cat="${cat.id}">
                          <span>${escapeHtml(cat.label)}</span>
                          ${icon('ArrowRight', 14)}
                        </button>
                        <div class="nav-dropdown-sublinks">
                          ${preview.map((svc) => `
                            <button type="button" class="nav-dropdown-sublink" data-route="service-detail" data-slug="${svc.slug}">
                              ${escapeHtml(svc.name)}
                            </button>
                          `).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          ${trailingNav.map((item) => `
            <button type="button" class="nav-link ${isNavActive(item.id) ? 'is-active' : ''}" data-route="${item.id}">
              ${item.label}
            </button>
          `).join('')}
        </nav>

        <div class="nav-actions">
          <button type="button" class="btn-primary btn-primary-sm nav-cta-desktop" data-route="contact">
            Get Started
          </button>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="${state.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}" aria-expanded="${state.mobileMenuOpen}">
            ${state.mobileMenuOpen ? icon('X', 20) : icon('Menu', 20)}
          </button>
        </div>
      </div>

      <div class="mobile-drawer ${state.mobileMenuOpen ? 'is-open' : ''}" id="mobile-drawer">
        <div class="mobile-nav-list">
          <button type="button" class="mobile-nav-item ${isNavActive('home') ? 'is-active' : ''}" data-route="home">Home</button>
          <button type="button" class="mobile-nav-item ${isNavActive('about') ? 'is-active' : ''}" data-route="about">About Us</button>
          <div>
            <button type="button" class="mobile-nav-item ${isNavActive('services') ? 'is-active' : ''}" id="mobile-services-toggle">
              <span>Services</span>
              ${icon('ChevronDown', 16)}
            </button>
            <div class="mobile-subservices ${state.mobileServicesOpen ? 'is-open' : ''}">
              <button type="button" class="mobile-sub-btn" style="color:#F5C16C;font-weight:600" data-route="services">All 34 Services Overview</button>
              ${SERVICE_CATEGORIES.map((cat) => `
                <button type="button" class="mobile-sub-btn" data-route="services" data-cat="${cat.id}">${escapeHtml(cat.label)}</button>
              `).join('')}
            </div>
          </div>
          <button type="button" class="mobile-nav-item ${isNavActive('blog') ? 'is-active' : ''}" data-route="blog">Blog</button>
          <button type="button" class="mobile-nav-item ${isNavActive('faqs') ? 'is-active' : ''}" data-route="faqs">FAQs</button>
          <button type="button" class="mobile-nav-item ${isNavActive('contact') ? 'is-active' : ''}" data-route="contact">Contact</button>
          <button type="button" class="btn-primary" style="width:100%;margin-top:0.75rem" data-route="contact">Get Started</button>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const year = new Date().getFullYear();

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div style="display:flex;flex-direction:column;gap:1rem">
            <a href="#home" data-route="home" style="display:inline-block">${renderBrandLogo('md', true)}</a>
            <p class="font-display text-gradient-gold" style="font-weight:600;font-size:1rem">
              Building Visibility. Creating Opportunities. Growing Businesses.
            </p>
            <p style="font-size:0.875rem;color:rgba(99,179,237,0.9);line-height:1.65;max-width:24rem">
              An international digital growth agency uniting technical SEO, Generative Engine Optimization (GEO), paid media, and authoritative content systems.
            </p>
            <div style="padding-top:0.35rem;display:flex;align-items:center;gap:0.75rem">
              ${[
                { label: 'LinkedIn', short: 'in' },
                { label: 'X / Twitter', short: 'X' },
                { label: 'YouTube', short: 'YT' },
                { label: 'Instagram', short: 'IG' },
              ].map((s) => `
                <button type="button" data-route="contact" aria-label="${s.label} placeholder link" title="${s.label} (Placeholder)" class="icon-square-btn font-mono" style="width:2.5rem;height:2.5rem;font-size:0.75rem;font-weight:600">
                  ${s.short}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <h3 class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF;margin-bottom:1rem">Quick Navigation</h3>
            <ul class="footer-link-list">
              <li><button type="button" class="footer-link-btn" data-route="home">Home</button></li>
              <li><button type="button" class="footer-link-btn" data-route="about">About Us</button></li>
              <li><button type="button" class="footer-link-btn" data-route="services">All Services</button></li>
              <li><button type="button" class="footer-link-btn" data-route="blog">Growth Blog</button></li>
              <li><button type="button" class="footer-link-btn" data-route="faqs">FAQs</button></li>
              <li><button type="button" class="footer-link-btn" data-route="contact">Contact</button></li>
            </ul>
          </div>

          <div>
            <h3 class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF;margin-bottom:1rem">Core Service Pillars</h3>
            <ul class="footer-link-list">
              ${SERVICE_CATEGORIES.map((cat) => `
                <li><button type="button" class="footer-link-btn" data-route="services" data-cat="${cat.id}">${escapeHtml(cat.label)}</button></li>
              `).join('')}
            </ul>
          </div>

          <div style="display:flex;flex-direction:column;gap:1.5rem">
            <div>
              <h3 class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF;margin-bottom:0.75rem">Featured Guides</h3>
              <ul class="footer-link-list">
                ${BLOG_ARTICLES.slice(0, 3).map((post) => `
                  <li><button type="button" class="footer-link-btn" data-route="blog-detail" data-slug="${post.slug}">${escapeHtml(post.title)}</button></li>
                `).join('')}
              </ul>
            </div>

            <div>
              <h3 class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF;margin-bottom:0.75rem">Contact Information (Placeholders)</h3>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.5rem;font-size:0.75rem;color:rgba(99,179,237,0.9)">
                <li style="display:flex;align-items:center;gap:0.5rem"><span style="color:#FF923D">${icon('Mail', 14)}</span><span>hello@beaconscale.example</span></li>
                <li style="display:flex;align-items:center;gap:0.5rem"><span style="color:#FF923D">${icon('Phone', 14)}</span><span>+1 (555) 019-4820 (Demo)</span></li>
                <li style="display:flex;align-items:center;gap:0.5rem"><span style="color:#FF923D">${icon('MapPin', 14)}</span><span>London · New York · Singapore</span></li>
                <li style="display:flex;align-items:center;gap:0.5rem"><span style="color:#FF923D">${icon('Globe', 14)}</span><span>International Remote Coverage</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© ${year} BeaconScale Digital Growth Agency. All rights reserved. Editable agency template.</p>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.25rem">
            <button type="button" class="footer-link-btn" data-route="privacy">Privacy Policy</button>
            <button type="button" class="footer-link-btn" data-route="terms">Terms &amp; Conditions</button>
            <button type="button" class="footer-link-btn" data-route="cookies">Cookie Policy</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     SECTION RENDERERS (Hero, About, Services, How We Work)
     ========================================================================== */
  function renderHeroSection() {
    const nodes = [
      { x: '12%', y: '22%', delay: '0s', size: 6 },
      { x: '26%', y: '74%', delay: '0.8s', size: 5 },
      { x: '48%', y: '18%', delay: '1.4s', size: 4 },
      { x: '68%', y: '80%', delay: '0.5s', size: 6 },
      { x: '84%', y: '28%', delay: '1.1s', size: 5 },
      { x: '91%', y: '62%', delay: '1.7s', size: 4 },
    ];

    return `
      <section id="home" class="hero-section">
        <div class="hero-backdrop-wrap" id="hero-parallax-bg" aria-hidden="true">
          <img src="./assets/images/hero_growth_backdrop_1796193953997.jpg" alt="Abstract 3D digital growth network visualization" class="hero-backdrop-img" />
          <div class="hero-scrim-v"></div>
          <div class="hero-scrim-h"></div>
        </div>

        <div class="hero-pointer-glow" id="hero-pointer-glow" aria-hidden="true"></div>

        <div class="hero-particles" aria-hidden="true">
          ${nodes.map((n) => `
            <span class="hero-particle" style="left:${n.x};top:${n.y};width:${n.size}px;height:${n.size}px;animation-delay:${n.delay};"></span>
          `).join('')}
        </div>

        <div class="container hero-grid">
          <div>
            <div class="hero-kicker">
              ${renderBrandLogo('sm', false)}
              <span class="hero-kicker-text">BeaconScale Digital Growth Agency</span>
            </div>

            <h1 class="hero-title">
              Build Your Business.
              <span class="hero-title-accent text-gradient-gold">Grow With Us.</span>
            </h1>

            <p class="hero-subtitle">
              We combine intelligent marketing strategies, search visibility, creative content and performance-driven advertising to help ambitious businesses grow.
            </p>

            <div class="hero-ctas">
              <button type="button" class="btn-primary" data-route="contact">
                <span>Let&apos;s Grow Together</span>
                ${icon('ArrowRight', 16)}
              </button>
              <button type="button" class="btn-secondary" data-action="scroll-services">
                <span>Explore Our Services</span>
              </button>
            </div>

            <div class="hero-disciplines">
              <span>SEO &amp; Technical Architecture</span>
              <span class="sep-dot" aria-hidden="true">·</span>
              <span>Generative Engine Optimization (GEO)</span>
              <span class="sep-dot" aria-hidden="true">·</span>
              <span>Paid Media &amp; CRO</span>
              <span class="sep-dot" aria-hidden="true">·</span>
              <span>Editorial Authority</span>
            </div>
          </div>

          <div>
            <div class="hero-viz-card" id="hero-viz-card">
              <div class="hero-viz-header">
                <div>
                  <p class="font-display" style="font-weight:600;color:#F5F8FF;font-size:1rem">Search &amp; Demand Trajectory</p>
                  <p style="font-size:0.75rem;color:#63B3ED">Illustrative Multi-Channel Growth Architecture</p>
                </div>
                ${renderBrandLogo('sm', false)}
              </div>

              <div class="hero-viz-svg-box">
                <svg viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto" role="img" aria-label="Illustrative multi-channel visibility curve">
                  <defs>
                    <linearGradient id="heroCurveArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#FF923D" stop-opacity="0.32" />
                      <stop offset="100%" stop-color="#FF923D" stop-opacity="0" />
                    </linearGradient>
                    <linearGradient id="heroCurveStroke" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#63B3ED" />
                      <stop offset="50%" stop-color="#FF923D" />
                      <stop offset="100%" stop-color="#F5C16C" />
                    </linearGradient>
                  </defs>
                  ${[40, 85, 130, 175].map((y) => `<line x1="12" y1="${y}" x2="408" y2="${y}" stroke="#63B3ED" stroke-opacity="0.1" stroke-dasharray="4 4" />`).join('')}
                  <path d="M16 168 C85 152, 145 138, 210 122 C280 105, 345 92, 404 78" stroke="#2583E8" stroke-opacity="0.65" stroke-width="2" stroke-dasharray="5 4" />
                  <path d="M16 175 C85 168, 145 142, 210 112 C275 82, 338 45, 404 24 L404 190 L16 190 Z" fill="url(#heroCurveArea)" />
                  <path d="M16 175 C85 168, 145 142, 210 112 C275 82, 338 45, 404 24" stroke="url(#heroCurveStroke)" stroke-width="3" stroke-linecap="round" class="hero-curve-draw" />
                  ${[
                    { cx: 16, cy: 175, label: 'Audit' },
                    { cx: 145, cy: 142, label: 'Intent' },
                    { cx: 275, cy: 82, label: 'Authority' },
                    { cx: 404, cy: 24, label: 'Scale' },
                  ].map((pt) => `
                    <circle cx="${pt.cx}" cy="${pt.cy}" r="5.5" fill="#071629" stroke="#F5C16C" stroke-width="2.5" />
                    <text x="${pt.cx === 404 ? pt.cx - 26 : pt.cx + 4}" y="${pt.cy - 10}" fill="#F5F8FF" fill-opacity="0.85" font-size="10" font-family="JetBrains Mono, monospace">${pt.label}</text>
                  `).join('')}
                </svg>
              </div>

              <div class="hero-pillars-grid">
                <button type="button" class="hero-pillar-btn" data-route="services" data-cat="seo">
                  <span style="color:#63B3ED;display:block;margin-bottom:0.35rem">${icon('Compass', 16)}</span>
                  <p style="font-size:0.75rem;font-weight:600;color:#F5F8FF">12 SEO Disciplines</p>
                  <p style="font-size:0.6875rem;color:rgba(99,179,237,0.85);margin-top:0.15rem">Technical to Local</p>
                </button>
                <button type="button" class="hero-pillar-btn" data-route="services" data-cat="search-ai">
                  <span style="color:#FF923D;display:block;margin-bottom:0.35rem">${icon('Globe', 16)}</span>
                  <p style="font-size:0.75rem;font-weight:600;color:#F5F8FF">GEO &amp; ASO</p>
                  <p style="font-size:0.6875rem;color:rgba(99,179,237,0.85);margin-top:0.15rem">AI Search Visibility</p>
                </button>
                <button type="button" class="hero-pillar-btn" data-route="services" data-cat="paid-advertising">
                  <span style="color:#F5C16C;display:block;margin-bottom:0.35rem">${icon('TrendingUp', 16)}</span>
                  <p style="font-size:0.75rem;font-weight:600;color:#F5F8FF">Paid &amp; CRO</p>
                  <p style="font-size:0.6875rem;color:rgba(99,179,237,0.85);margin-top:0.15rem">Google, Meta &amp; Video</p>
                </button>
              </div>

              <div style="margin-top:1rem;font-size:0.7rem;color:rgba(99,179,237,0.82);display:flex;align-items:center;gap:0.4rem">
                <span style="color:#FF923D">${icon('Layers', 14)}</span>
                <span>Conceptual growth curve — click any pillar to inspect</span>
              </div>
            </div>
          </div>
        </div>

        <div class="hero-scroll-wrap">
          <button type="button" class="hero-scroll-btn" data-action="scroll-services" aria-label="Scroll to explore sections">
            <span>Scroll to Explore</span>
            <span class="animate-bounce-subtle" style="color:#FF923D">${icon('ArrowDown', 16)}</span>
          </button>
        </div>
      </section>
    `;
  }

  function renderAboutSection(compact = false) {
    const active = ABOUT_PILLARS[state.aboutPillar] || ABOUT_PILLARS.mission;
    const synergyData = [
      { label: 'M1', baseline: 22, integrated: 26 },
      { label: 'M2', baseline: 25, integrated: 38 },
      { label: 'M3', baseline: 28, integrated: 54 },
      { label: 'M4', baseline: 30, integrated: 71 },
      { label: 'M5', baseline: 33, integrated: 84 },
      { label: 'M6', baseline: 35, integrated: 95 },
    ];

    return `
      <section id="about" class="section-gradient">
        <div class="container">
          <div class="about-split">
            <div class="about-left">
              <div>
                <p class="section-eyebrow">About BeaconScale · International Growth Partner</p>
                <h2 class="section-heading">
                  Your Growth Partner in the <span class="text-gradient-gold">Digital World.</span>
                </h2>
                <p class="section-lead">
                  We help businesses establish their digital presence, increase visibility, attract qualified audiences and build sustainable growth through integrated digital marketing strategies.
                </p>

                <div role="tablist" aria-label="Agency Philosophy" class="segmented-tabs">
                  ${Object.entries(ABOUT_PILLARS).map(([key, item]) => `
                    <button type="button" role="tab" aria-selected="${state.aboutPillar === key}" class="tab-btn ${state.aboutPillar === key ? 'is-active' : ''}" data-about-pillar="${key}">
                      ${icon(item.icon, 14)}
                      <span>${item.label}</span>
                    </button>
                  `).join('')}
                </div>

                <div class="about-pillar-box">
                  <h3 class="font-display" style="font-weight:600;font-size:1.25rem;color:#F5F8FF">${escapeHtml(active.title)}</h3>
                  <p style="margin-top:0.75rem;font-size:0.9375rem;color:rgba(245,248,255,0.8);line-height:1.65">${escapeHtml(active.body)}</p>
                  <ul class="about-points">
                    ${active.points.map((pt) => `
                      <li class="about-point-item">
                        <span style="color:#FF923D;margin-top:0.15rem;flex-shrink:0">${icon('CheckCircle2', 16)}</span>
                        <span>${escapeHtml(pt)}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              ${compact ? `
                <div style="margin-top:1.75rem">
                  <button type="button" class="btn-link-gold" data-route="about">
                    <span>Read Full Agency Story &amp; Methodology</span>
                    ${icon('ArrowRight', 16)}
                  </button>
                </div>
              ` : ''}
            </div>

            <div class="about-right">
              <div class="about-studio-card">
                <img src="./assets/images/about_agency_studio_1796193955105.jpg" alt="BeaconScale modern international digital strategy studio" class="about-studio-img" />
                <div class="about-studio-overlay"></div>
                <div class="about-studio-caption">
                  <p class="font-display" style="font-weight:600;font-size:1rem;color:#F5F8FF">Integrated Strategy Architecture</p>
                  <p style="font-size:0.75rem;color:#63B3ED">Cross-disciplinary teams across search, creative, paid media, and analytics</p>
                </div>
              </div>

              <div class="glass-panel" style="padding:1.25rem">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.75rem">
                  <div>
                    <h3 class="font-display" style="font-weight:600;font-size:0.95rem;color:#F5F8FF">Compounding Channel Synergy Model</h3>
                    <p style="font-size:0.75rem;color:#63B3ED">Editable Demo Comparison: Isolated Tactics vs. Integrated Strategy</p>
                  </div>
                  <div style="display:flex;align-items:center;gap:1rem;font-size:0.75rem">
                    <span style="display:inline-flex;align-items:center;gap:0.375rem;color:#F5C16C">
                      <span style="width:10px;height:2px;background:#FF923D;display:inline-block"></span>Integrated
                    </span>
                    <span style="display:inline-flex;align-items:center;gap:0.375rem;color:#63B3ED">
                      <span style="width:10px;height:2px;background:#63B3ED;display:inline-block"></span>Siloed
                    </span>
                  </div>
                </div>
                ${renderInteractiveChart({
                  id: 'about-synergy',
                  data: synergyData,
                  primaryKey: 'integrated',
                  secondaryKey: 'baseline',
                  primaryLabel: 'Integrated Strategy (Model)',
                  secondaryLabel: 'Siloed Baseline (Model)',
                  height: 175,
                })}
              </div>
            </div>
          </div>

          <div class="metrics-divider">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:1.5rem">
              <h3 class="font-display" style="font-weight:600;font-size:1.125rem;color:#F5F8FF">Agency Architecture Snapshot</h3>
              <p style="font-size:0.75rem;color:rgba(99,179,237,0.85)">Editable demo content · Illustrative framework figures, not fabricated client claims</p>
            </div>
            <div class="metrics-grid">
              ${DEMO_AGENCY_METRICS.map((stat) => `
                <div class="metric-card">
                  <p class="metric-value text-gradient-gold tabular-nums" data-counter-target="${stat.value}" data-counter-suffix="${escapeHtml(stat.suffix)}">
                    0${escapeHtml(stat.suffix)}
                  </p>
                  <p class="font-display" style="margin-top:0.35rem;font-weight:600;font-size:0.875rem;color:#F5F8FF">${escapeHtml(stat.label)}</p>
                  <p style="margin-top:0.25rem;font-size:0.75rem;color:rgba(99,179,237,0.85)">${escapeHtml(stat.context)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderServiceCard(svc) {
    const isFlipped = state.flippedServiceIds.has(svc.id);
    return `
      <div class="service-card-wrap ${isFlipped ? 'is-flipped' : ''}" data-card-id="${svc.id}">
        <div class="service-card-inner">
          <article class="service-card-face neon-card-border">
            <div>
              <div class="service-card-head">
                <span class="service-icon-box">${icon(svc.iconName, 20)}</span>
                <div style="min-width:0">
                  <p style="font-size:0.75rem;color:#63B3ED;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(svc.categoryName)}</p>
                  <h3 class="font-display" style="font-weight:600;font-size:1.125rem;color:#F5F8FF;line-height:1.3">${escapeHtml(svc.name)}</h3>
                </div>
              </div>
              <p class="service-card-desc">${escapeHtml(svc.shortDescription)}</p>
            </div>
            <div class="service-card-foot">
              <button type="button" class="btn-link-gold" data-route="service-detail" data-slug="${svc.slug}">
                <span>Learn More</span>
                ${icon('ArrowRight', 15)}
              </button>
              <button type="button" class="flip-btn" data-flip-card="${svc.id}" aria-label="Preview objectives for ${escapeHtml(svc.name)}">
                ${icon('RotateCw', 14)}
                <span>Flip Card</span>
              </button>
            </div>
          </article>

          <article class="service-card-face service-card-back neon-card-border">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding-bottom:0.75rem;border-bottom:1px solid rgba(99,179,237,0.15)">
                <h3 class="font-display" style="font-weight:600;font-size:1rem;color:#F5C16C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(svc.name)} · Core Focus</h3>
                <button type="button" class="flip-btn" data-flip-card="${svc.id}" aria-label="Flip back ${escapeHtml(svc.name)} card">
                  ${icon('RotateCw', 12)}
                  <span>Front</span>
                </button>
              </div>
              <ul style="margin-top:0.85rem;list-style:none;display:flex;flex-direction:column;gap:0.5rem">
                ${svc.objectives.slice(0, 3).map((obj, idx) => `
                  <li style="font-size:0.75rem;color:rgba(245,248,255,0.86);line-height:1.5;display:flex;align-items:flex-start;gap:0.5rem">
                    <span class="font-mono" style="color:#FF923D;flex-shrink:0">0${idx + 1}.</span>
                    <span>${escapeHtml(obj)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
            <button type="button" class="btn-primary" style="width:100%;padding:0.65rem 1rem;font-size:0.75rem" data-route="service-detail" data-slug="${svc.slug}">
              <span>Open Growth Visualization &amp; Blueprint</span>
              ${icon('ArrowRight', 14)}
            </button>
          </article>
        </div>
      </div>
    `;
  }

  function renderServicesSection() {
    const q = state.serviceSearchQuery.trim().toLowerCase();
    const cat = state.selectedServiceCategory;
    const filtered = SERVICES.filter((svc) => {
      const matchCat = cat === 'all' || svc.categoryId === cat;
      const matchQ =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        svc.categoryName.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    const activeCatMeta = SERVICE_CATEGORIES.find((c) => c.id === cat);

    return `
      <section id="services" class="section-dark">
        <div class="container">
          <div class="services-header-row">
            <div style="max-width:42rem">
              <p class="section-eyebrow">34 Specialized Digital Growth Capabilities</p>
              <h2 class="section-heading">
                Full-Spectrum Services Built for <span class="text-gradient-gold">Compounding Growth.</span>
              </h2>
              <p class="section-lead">
                Explore any category below, flip cards to preview strategic objectives, or open a dedicated service blueprint with an interactive growth visualization.
              </p>
            </div>

            <div class="service-search-wrap">
              <span class="service-search-icon">${icon('Search', 16)}</span>
              <input type="search" id="service-search-input" class="service-search-input" value="${escapeHtml(state.serviceSearchQuery)}" placeholder="Filter 34 services..." aria-label="Filter services by keyword" />
              ${state.serviceSearchQuery ? `
                <button type="button" id="service-search-clear" class="service-search-clear" aria-label="Clear service filter">
                  ${icon('X', 14)}
                </button>
              ` : ''}
            </div>
          </div>

          <div role="tablist" aria-label="Service Categories" class="category-tabs-bar">
            <button type="button" role="tab" aria-selected="${cat === 'all'}" class="tab-btn ${cat === 'all' ? 'is-active' : ''}" data-service-cat="all">
              All Services (34)
            </button>
            ${SERVICE_CATEGORIES.map((c) => `
              <button type="button" role="tab" aria-selected="${cat === c.id}" class="tab-btn ${cat === c.id ? 'is-active' : ''}" data-service-cat="${c.id}">
                ${escapeHtml(c.shortLabel)}
              </button>
            `).join('')}
          </div>

          ${activeCatMeta ? `
            <div class="category-context-bar">
              <h3 class="font-display" style="font-weight:600;font-size:1.125rem;color:#F5F8FF">${escapeHtml(activeCatMeta.label)}</h3>
              <p style="font-size:0.875rem;color:#63B3ED">${escapeHtml(activeCatMeta.description)}</p>
            </div>
          ` : ''}

          ${filtered.length === 0 ? `
            <div class="glass-panel" style="margin-top:2.5rem;padding:2.5rem;text-align:center">
              <p class="font-display" style="font-weight:600;font-size:1.125rem;color:#F5F8FF">
                No services matched &ldquo;${escapeHtml(state.serviceSearchQuery)}&rdquo;
              </p>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#63B3ED">
                Try clearing your filter or switching to All Services (34).
              </p>
              <button type="button" id="reset-service-filters" class="btn-primary" style="margin-top:1.25rem;padding:0.65rem 1.25rem;font-size:0.875rem">
                Reset Filters
              </button>
            </div>
          ` : `
            <div class="services-grid">
              ${filtered.map(renderServiceCard).join('')}
            </div>
          `}
        </div>
      </section>
    `;
  }

  function renderHowWeWorkSection() {
    const current = HOW_WE_WORK_STEPS[state.activeWorkStepIndex] || HOW_WE_WORK_STEPS[0];
    return `
      <section id="how-we-work" class="section-gradient">
        <div class="container">
          <div style="max-width:42rem">
            <p class="section-eyebrow">Operating Methodology</p>
            <h2 class="section-heading">
              How We Work From <span class="text-gradient-gold">Discovery to Scale.</span>
            </h2>
            <p class="section-lead">
              Six disciplined phases designed to eliminate guesswork, align channels, and turn marketing investment into compounding momentum.
            </p>
          </div>

          <div class="timeline-wrapper">
            <div class="timeline-connector-desktop" aria-hidden="true"></div>
            <div class="timeline-grid">
              ${HOW_WE_WORK_STEPS.map((step, idx) => `
                <button type="button" class="timeline-step-btn ${idx === state.activeWorkStepIndex ? 'is-active' : ''}" data-work-step="${idx}">
                  <span class="timeline-node tabular-nums">${step.number}</span>
                  <div>
                    <h3 class="font-display" style="font-weight:700;font-size:1rem;color:#F5F8FF">${escapeHtml(step.title)}</h3>
                    <p style="margin-top:0.25rem;font-size:0.75rem;color:#63B3ED;line-height:1.35">${escapeHtml(step.subtitle)}</p>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="timeline-detail-card">
            <div style="max-width:42rem">
              <p class="font-mono tabular-nums" style="font-size:0.75rem;color:#FF923D">
                Phase ${current.number} · ${escapeHtml(current.subtitle)}
              </p>
              <h3 class="font-display" style="margin-top:0.25rem;font-weight:700;font-size:1.5rem;color:#F5F8FF">
                ${escapeHtml(current.title)}
              </h3>
              <p style="margin-top:0.65rem;font-size:0.9375rem;color:rgba(245,248,255,0.84);line-height:1.65">
                ${escapeHtml(current.description)}
              </p>
            </div>
            <div style="border-radius:0.75rem;background:rgba(7,22,41,0.85);border:1px solid rgba(99,179,237,0.2);padding:1rem 1.25rem;min-width:250px">
              <p style="font-size:0.75rem;color:#63B3ED">Primary Phase Output</p>
              <p class="font-display" style="margin-top:0.25rem;font-weight:600;font-size:0.9375rem;color:#F5C16C">
                ${escapeHtml(current.deliverable)}
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     TESTIMONIALS, BLOG, FAQ & CONTACT RENDERERS
     ========================================================================== */
  function renderTestimonialsCarousel() {
    const current = SAMPLE_TESTIMONIALS[state.testimonialIndex] || SAMPLE_TESTIMONIALS[0];
    return `
      <section aria-label="Sample Client Testimonials" class="section-dark">
        <div class="container">
          <div class="carousel-header">
            <div style="max-width:42rem">
              <p class="section-eyebrow">Sample Testimonials · Editable Demo Placeholders</p>
              <h2 class="section-heading">
                How Growth Teams <span class="text-gradient-gold">Experience the Partnership.</span>
              </h2>
            </div>
            <div class="carousel-controls">
              <button type="button" id="testimonial-prev" class="icon-square-btn" aria-label="Previous sample testimonial">
                ${icon('ChevronLeft', 20)}
              </button>
              <button type="button" id="testimonial-next" class="icon-square-btn" aria-label="Next sample testimonial">
                ${icon('ChevronRight', 20)}
              </button>
            </div>
          </div>

          <div class="testimonial-box">
            <div class="testimonial-grid">
              <div class="testimonial-profile">
                <div style="display:flex;align-items:center;gap:1rem">
                  <div class="avatar-badge">${escapeHtml(current.initials)}</div>
                  <div>
                    <h3 class="font-display" style="font-weight:600;font-size:1.0625rem;color:#F5F8FF">${escapeHtml(current.clientName)}</h3>
                    <p style="font-size:0.8125rem;color:#63B3ED">${escapeHtml(current.role)} · ${escapeHtml(current.company)}</p>
                  </div>
                </div>

                <div style="margin-top:1.25rem;display:flex;align-items:center;gap:0.35rem" aria-label="Sample ${current.rating} out of 5 star rating">
                  ${Array.from({ length: current.rating }).map(() => `<span style="color:#F5C16C">${icon('Star', 16, '', true)}</span>`).join('')}
                  <span style="margin-left:0.5rem;font-size:0.75rem;color:rgba(99,179,237,0.85)">Sample rating placeholder</span>
                </div>

                <div style="margin-top:1.25rem;display:flex;flex-direction:column;gap:0.5rem;font-size:0.75rem">
                  <p style="color:#63B3ED"><span style="color:rgba(245,248,255,0.92);font-weight:600">Context: </span>${escapeHtml(current.beforeContext)}</p>
                  <p style="color:#63B3ED"><span style="color:#F5C16C;font-weight:600">Focus: </span>${escapeHtml(current.outcomeSummary)}</p>
                </div>
              </div>

              <div>
                <div style="color:rgba(255,146,61,0.65);margin-bottom:1rem">${icon('Quote', 30)}</div>
                <blockquote style="margin:0;font-size:1.15rem;line-height:1.68;color:rgba(245,248,255,0.92)">
                  &ldquo;${escapeHtml(current.quote)}&rdquo;
                </blockquote>
                <p style="margin-top:1rem;font-size:0.75rem;color:rgba(99,179,237,0.82)">
                  ${escapeHtml(current.industry)} · Clearly marked sample testimonial for agency template demonstration
                </p>
              </div>
            </div>

            <div class="carousel-footer">
              <div class="dot-indicators">
                ${SAMPLE_TESTIMONIALS.map((item, idx) => `
                  <button type="button" class="dot-btn ${idx === state.testimonialIndex ? 'is-active' : ''}" data-testimonial-dot="${idx}" aria-label="View sample testimonial ${idx + 1}"></button>
                `).join('')}
              </div>
              <span class="font-mono tabular-nums" style="font-size:0.75rem;color:#63B3ED">
                0${state.testimonialIndex + 1} / 0${SAMPLE_TESTIMONIALS.length}
              </span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderBlogHighlightsSection() {
    return `
      <section id="blog" class="section-gradient">
        <div class="container">
          <div class="carousel-header">
            <div style="max-width:42rem">
              <p class="section-eyebrow">Growth Insights &amp; Playbooks</p>
              <h2 class="section-heading">
                Editorial Perspectives on <span class="text-gradient-gold">Search, AI &amp; Demand.</span>
              </h2>
              <p class="section-lead">
                In-depth guides written for marketing leaders navigating technical SEO, Generative Engine Optimization, paid media economics, and brand authority.
              </p>
            </div>
            <button type="button" class="btn-secondary" data-route="blog">
              <span>View All 6 Articles</span>
              ${icon('ArrowRight', 16)}
            </button>
          </div>

          <div class="blog-grid">
            ${BLOG_ARTICLES.map((article) => `
              <article class="blog-card">
                <button type="button" class="blog-card-media" data-route="blog-detail" data-slug="${article.slug}">
                  <img src="${article.coverImage}" alt="${escapeHtml(article.coverAlt)}" class="blog-card-img" loading="lazy" />
                  <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(7,22,41,0.8) 100%)"></div>
                </button>
                <div class="blog-card-body">
                  <div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-size:0.75rem;color:#63B3ED">
                      <span>${escapeHtml(article.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span class="font-mono tabular-nums">${escapeHtml(article.readingTime)}</span>
                    </div>
                    <h3 class="font-display" style="margin-top:0.65rem;font-weight:700;font-size:1.25rem;color:#F5F8FF;line-height:1.35">
                      <button type="button" style="text-align:left" data-route="blog-detail" data-slug="${article.slug}">${escapeHtml(article.title)}</button>
                    </h3>
                    <p style="margin-top:0.75rem;font-size:0.875rem;color:rgba(245,248,255,0.78);line-height:1.6">
                      ${escapeHtml(article.excerpt)}
                    </p>
                  </div>
                  <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid rgba(99,179,237,0.15);display:flex;align-items:center;justify-content:space-between;gap:0.75rem">
                    <span style="font-size:0.75rem;color:rgba(99,179,237,0.85);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(article.publishedDatePlaceholder)}</span>
                    <button type="button" class="btn-link-gold" data-route="blog-detail" data-slug="${article.slug}">
                      <span>Read Guide</span>
                      ${icon('ArrowRight', 15)}
                    </button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderFaqAccordion(limit = null) {
    const items = limit ? AGENCY_FAQS.slice(0, limit) : AGENCY_FAQS;
    return `
      <section id="faqs" class="section-gradient">
        <div class="container">
          <div class="faq-grid">
            <div class="faq-sticky">
              <p class="section-eyebrow">Frequently Asked Questions</p>
              <h2 class="section-heading">
                Clarity Before We <span class="text-gradient-gold">Start Building.</span>
              </h2>
              <p class="section-lead">
                Answers on how we approach SEO, Generative Engine Optimization, paid media, international campaigns, and campaign attribution.
              </p>

              <div class="glass-panel" style="margin-top:2rem;padding:1.5rem">
                <div style="display:flex;align-items:center;gap:0.625rem;color:#F5C16C;margin-bottom:0.625rem">
                  ${icon('Shield', 20)}
                  <h3 class="font-display" style="font-weight:600;font-size:1rem;color:#F5F8FF">Privacy &amp; Inquiry Handling Overview</h3>
                </div>
                <p style="font-size:0.875rem;color:rgba(245,248,255,0.78);line-height:1.65">
                  This static demonstration site runs purely in your browser with no backend database. Business details entered into the inquiry form are validated client-side to preview the agency workflow and are not transmitted to external servers.
                </p>
                <button type="button" class="btn-link-gold" style="margin-top:1rem;color:#63B3ED" data-route="privacy">
                  <span>Read Full Privacy Policy</span>
                  ${icon('ArrowRight', 15)}
                </button>
              </div>

              ${limit && limit < AGENCY_FAQS.length ? `
                <div style="margin-top:1.5rem">
                  <button type="button" class="btn-secondary" data-route="faqs">
                    <span>View All ${AGENCY_FAQS.length} Questions</span>
                    ${icon('ArrowRight', 15)}
                  </button>
                </div>
              ` : ''}
            </div>

            <div class="faq-list">
              ${items.map((faq) => {
                const isOpen = state.openFaqId === faq.id;
                return `
                  <div class="faq-item ${isOpen ? 'is-open' : ''}">
                    <button type="button" class="faq-trigger" aria-expanded="${isOpen}" data-faq-toggle="${faq.id}">
                      <span>${escapeHtml(faq.question)}</span>
                      <span class="faq-chevron">${icon('ChevronDown', 18)}</span>
                    </button>
                    <div class="faq-panel">
                      <p style="font-size:0.9375rem;color:rgba(245,248,255,0.82);line-height:1.65;margin-top:0.5rem">
                        ${escapeHtml(faq.answer)}
                      </p>
                      ${faq.relatedServiceSlug ? `
                        <button type="button" class="btn-link-gold" style="margin-top:0.75rem;font-size:0.8125rem" data-route="service-detail" data-slug="${faq.relatedServiceSlug}">
                          <span>${escapeHtml(faq.relatedServiceLabel)}</span>
                          ${icon('ArrowRight', 14)}
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  const INDUSTRIES = [
    'B2B SaaS & Technology',
    'E-Commerce & Retail',
    'Professional Services & Consulting',
    'Healthcare & Wellness',
    'Real Estate & Architecture',
    'Education & EdTech',
    'Manufacturing & Logistics',
    'Hospitality & Travel',
    'Finance & Legal',
    'Other Industry',
  ];

  function renderContactForm() {
    const { values, errors, isSubmitting, submittedSnapshot } = state.contact;
    const errorCount = Object.keys(errors).filter((k) => errors[k]).length;

    return `
      <section id="contact" class="section-dark">
        <div class="container container-narrow">
          <div style="text-align:center;max-width:42rem;margin:0 auto 3rem">
            <p class="section-eyebrow">Start Your Strategy Conversation</p>
            <h2 class="section-heading">
              Let&apos;s Discuss Your Next <span class="text-gradient-gold">Growth Opportunity.</span>
            </h2>
            <p class="section-lead">
              Tell us about your business, your goals and the challenges you&apos;re facing. Our team will review your inquiry and get back to you as soon as possible.
            </p>
          </div>

          <div class="contact-card">
            ${submittedSnapshot ? `
              <div style="padding:1.5rem 0;text-align:center;max-width:42rem;margin:0 auto">
                <div style="width:3.5rem;height:3.5rem;border-radius:1rem;background:rgba(37,131,232,0.2);border:1px solid rgba(99,179,237,0.4);display:flex;align-items:center;justify-content:center;color:#F5C16C;margin:0 auto 1.25rem">
                  ${icon('CheckCircle2', 28)}
                </div>
                <h3 class="font-display" style="font-weight:700;font-size:1.75rem;color:#F5F8FF">Inquiry Brief Validated &amp; Prepared</h3>
                <p style="margin-top:0.75rem;font-size:0.95rem;color:rgba(245,248,255,0.84);line-height:1.65">
                  Thank you, <strong style="color:#F5C16C">${escapeHtml(submittedSnapshot.fullName)}</strong>. Because this site is a static frontend-only demonstration without a backend server, no data was transmitted to an external agency inbox.
                </p>

                <div style="margin-top:1.5rem;border-radius:0.75rem;background:rgba(7,22,41,0.9);border:1px solid rgba(99,179,237,0.2);padding:1.25rem;text-align:left;font-size:0.84rem;display:flex;flex-direction:column;gap:0.5rem">
                  <p style="color:#63B3ED"><strong style="color:#F5F8FF">Business:</strong> ${escapeHtml(submittedSnapshot.businessName)} (${escapeHtml(submittedSnapshot.industry)})</p>
                  <p style="color:#63B3ED"><strong style="color:#F5F8FF">Selected Services:</strong> ${escapeHtml(submittedSnapshot.selectedServices.join(' · '))}</p>
                  <p style="color:#63B3ED"><strong style="color:#F5F8FF">Growth Goals:</strong> ${escapeHtml(submittedSnapshot.growthGoals)}</p>
                </div>

                <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem">
                  <button type="button" id="copy-inquiry-summary" class="btn-secondary">
                    ${icon('Copy', 16)}
                    <span>Copy Inquiry Summary</span>
                  </button>
                  <button type="button" id="reset-inquiry-form" class="btn-primary">
                    Submit Another Demo Inquiry
                  </button>
                </div>
              </div>
            ` : `
              <form id="business-inquiry-form" novalidate style="display:flex;flex-direction:column;gap:1.5rem">
                ${errorCount > 0 ? `
                  <div role="alert" class="alert-error-box">
                    <span style="color:#FF923D;margin-top:0.125rem;flex-shrink:0">${icon('AlertCircle', 20)}</span>
                    <div>
                      <p style="font-weight:600;font-size:0.875rem;color:#F5C16C">Please review ${errorCount} highlighted field${errorCount > 1 ? 's' : ''} below.</p>
                      <p style="font-size:0.75rem;color:rgba(245,248,255,0.8);margin-top:0.15rem">Required business and contact details ensure an accurate strategy response.</p>
                    </div>
                  </div>
                ` : ''}

                <div class="form-grid-2">
                  <div>
                    <label for="fullName" class="field-label">Full Name <span style="color:#FF923D">*</span></label>
                    <input id="fullName" name="fullName" type="text" class="field-input" value="${escapeHtml(values.fullName)}" placeholder="Alex Morgan" />
                    ${errors.fullName ? `<p class="field-error">${escapeHtml(errors.fullName)}</p>` : ''}
                  </div>
                  <div>
                    <label for="email" class="field-label">Email Address <span style="color:#FF923D">*</span></label>
                    <input id="email" name="email" type="email" class="field-input" value="${escapeHtml(values.email)}" placeholder="alex@company.com" />
                    ${errors.email ? `<p class="field-error">${escapeHtml(errors.email)}</p>` : ''}
                  </div>
                </div>

                <div class="form-grid-2">
                  <div>
                    <label for="phone" class="field-label">Phone / WhatsApp Number <span style="color:#FF923D">*</span></label>
                    <input id="phone" name="phone" type="tel" class="field-input" value="${escapeHtml(values.phone)}" placeholder="+1 (555) 234-5678" />
                    ${errors.phone ? `<p class="field-error">${escapeHtml(errors.phone)}</p>` : ''}
                  </div>
                  <div>
                    <label for="businessName" class="field-label">Business Name <span style="color:#FF923D">*</span></label>
                    <input id="businessName" name="businessName" type="text" class="field-input" value="${escapeHtml(values.businessName)}" placeholder="Northstar Commerce Ltd." />
                    ${errors.businessName ? `<p class="field-error">${escapeHtml(errors.businessName)}</p>` : ''}
                  </div>
                </div>

                <div class="form-grid-3">
                  <div>
                    <label for="websiteUrl" class="field-label">Website URL</label>
                    <input id="websiteUrl" name="websiteUrl" type="url" class="field-input" value="${escapeHtml(values.websiteUrl)}" placeholder="https://yourbusiness.com" />
                    ${errors.websiteUrl ? `<p class="field-error">${escapeHtml(errors.websiteUrl)}</p>` : ''}
                  </div>
                  <div>
                    <label for="facebookPage" class="field-label">Facebook Page URL or Name</label>
                    <input id="facebookPage" name="facebookPage" type="text" class="field-input" value="${escapeHtml(values.facebookPage)}" placeholder="facebook.com/yourbrand" />
                    ${errors.facebookPage ? `<p class="field-error">${escapeHtml(errors.facebookPage)}</p>` : ''}
                  </div>
                  <div>
                    <label for="industry" class="field-label">Business Industry <span style="color:#FF923D">*</span></label>
                    <select id="industry" name="industry" class="field-input">
                      <option value="">Select Industry</option>
                      ${INDUSTRIES.map((ind) => `<option value="${escapeHtml(ind)}" ${values.industry === ind ? 'selected' : ''}>${escapeHtml(ind)}</option>`).join('')}
                    </select>
                    ${errors.industry ? `<p class="field-error">${escapeHtml(errors.industry)}</p>` : ''}
                  </div>
                </div>

                <div>
                  <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0.5rem;margin-bottom:0.625rem">
                    <label class="field-label" style="margin-bottom:0">
                      Services Interested In <span style="color:#FF923D">*</span>
                      <span style="font-size:0.75rem;color:#63B3ED;font-weight:400"> (${values.selectedServices.length} selected)</span>
                    </label>
                    ${values.selectedServices.length ? `<button type="button" id="clear-selected-services" style="font-size:0.75rem;color:#63B3ED">Clear selection</button>` : ''}
                  </div>
                  <div class="service-multiselect-box">
                    ${SERVICE_CATEGORIES.map((cat) => {
                      const catSvcs = SERVICES.filter((s) => s.categoryId === cat.id);
                      return `
                        <div>
                          <p style="font-size:0.75rem;font-weight:600;color:#F5C16C;margin-bottom:0.5rem">${escapeHtml(cat.label)}</p>
                          <div class="service-chip-row">
                            ${catSvcs.map((svc) => {
                              const selected = values.selectedServices.includes(svc.name);
                              return `
                                <button type="button" class="service-chip-btn ${selected ? 'is-selected' : ''}" data-toggle-service="${escapeHtml(svc.name)}" aria-pressed="${selected}">
                                  ${selected ? `<span style="color:#F5C16C">${icon('Check', 12)}</span>` : ''}
                                  <span>${escapeHtml(svc.name)}</span>
                                </button>
                              `;
                            }).join('')}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                  ${errors.selectedServices ? `<p class="field-error">${escapeHtml(errors.selectedServices)}</p>` : ''}
                </div>

                <div>
                  <label for="aboutBusiness" class="field-label">Tell Us About Your Business <span style="color:#FF923D">*</span></label>
                  <textarea id="aboutBusiness" name="aboutBusiness" rows="4" class="field-input" placeholder="Share your core products or services, target markets, current marketing channels, and any challenges you've run into...">${escapeHtml(values.aboutBusiness)}</textarea>
                  ${errors.aboutBusiness ? `<p class="field-error">${escapeHtml(errors.aboutBusiness)}</p>` : ''}
                </div>

                <div>
                  <label for="growthGoals" class="field-label">What Are Your Main Growth Goals? <span style="color:#FF923D">*</span></label>
                  <textarea id="growthGoals" name="growthGoals" rows="3" class="field-input" placeholder="e.g., Increase qualified organic leads, launch Google & Meta campaigns, strengthen AI search visibility (GEO), or expand into new regions...">${escapeHtml(values.growthGoals)}</textarea>
                  ${errors.growthGoals ? `<p class="field-error">${escapeHtml(errors.growthGoals)}</p>` : ''}
                </div>

                <div style="padding-top:0.5rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem">
                  <p style="font-size:0.75rem;color:rgba(99,179,237,0.85);display:inline-flex;align-items:flex-start;gap:0.5rem;max-width:28rem">
                    <span style="color:#FF923D;margin-top:0.125rem;flex-shrink:0">${icon('ShieldCheck', 16)}</span>
                    <span>
                      Frontend-only demo handler: validates locally in your browser without transmitting data.
                      <button type="button" style="text-decoration:underline;color:#F5C16C" data-route="privacy">Privacy Policy</button>
                    </span>
                  </p>

                  <button type="submit" class="btn-primary" ${isSubmitting ? 'disabled' : ''}>
                    ${isSubmitting
                      ? `${icon('Loader2', 16, 'animate-spin')} <span>Preparing Inquiry...</span>`
                      : `${icon('Send', 16)} <span>Send My Business Inquiry</span>`}
                  </button>
                </div>
              </form>
            `}
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     DEDICATED PAGE RENDERERS
     ========================================================================== */
  function renderHomePage() {
    return (
      renderHeroSection() +
      renderAboutSection(true) +
      renderServicesSection() +
      renderHowWeWorkSection() +
      renderTestimonialsCarousel() +
      renderBlogHighlightsSection() +
      renderFaqAccordion(6) +
      renderContactForm()
    );
  }

  function renderAboutPage() {
    return `
      <div style="padding-top:5rem">
        <div class="container" style="padding-top:2.5rem;padding-bottom:1rem">
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Home / About Us</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3.25rem);font-weight:700;color:#F5F8FF">
            Built Around Sustainable <span class="text-gradient-gold">Digital Growth.</span>
          </h1>
        </div>
        ${renderAboutSection(false)}
        ${renderHowWeWorkSection()}
        ${renderTestimonialsCarousel()}
        <section class="section-dark" style="padding:4rem 0">
          <div class="container" style="text-align:center;max-width:48rem">
            <h2 class="font-display" style="font-size:clamp(1.65rem,3vw,2rem);font-weight:700;color:#F5F8FF">
              Ready to Align Your Search, Content, and Paid Channels?
            </h2>
            <p class="section-lead">Share your objectives and our team will map out a structured growth blueprint.</p>
            <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;justify-content:center;gap:1rem">
              <button type="button" class="btn-primary" data-route="contact">
                <span>Let&apos;s Grow Together</span>
                ${icon('ArrowRight', 16)}
              </button>
              <button type="button" class="btn-secondary" data-route="services">Browse 34 Services</button>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderServicesPage() {
    return `
      <div style="padding-top:5rem">
        <div class="container" style="padding-top:2.5rem;padding-bottom:0.5rem">
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Home / Services</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3.25rem);font-weight:700;color:#F5F8FF">
            Interactive Growth <span class="text-gradient-gold">Service Directory.</span>
          </h1>
        </div>
        ${renderServicesSection()}
        ${renderHowWeWorkSection()}
      </div>
    `;
  }

  function renderServiceDetailPage(slug) {
    const service = SERVICES.find((s) => s.slug === slug);
    if (!service) {
      return `
        <div class="container" style="padding:8rem 1rem 6rem;text-align:center;max-width:44rem">
          <h1 class="font-display" style="font-size:2rem;font-weight:700;color:#F5F8FF">Service Blueprint Not Found</h1>
          <p style="margin-top:0.75rem;color:#63B3ED">Browse our full catalog of 34 specialized digital marketing services below.</p>
          <button type="button" class="btn-primary" style="margin-top:1.5rem" data-route="services">View All Services</button>
        </div>
      `;
    }

    const stages = service.growthStages;
    const activeIdx = Math.min(state.activeGrowthStageIndex, stages.length - 1);
    const activeStage = stages[activeIdx];
    const chartData = stages.map((st) => ({
      label: st.title,
      momentum: st.momentumIndex,
      visibility: st.visibilityIndex,
    }));
    const related = service.relatedSlugs
      .map((rs) => SERVICES.find((s) => s.slug === rs))
      .filter(Boolean);

    return `
      <div style="padding:6rem 0 6rem">
        <div class="container" style="display:flex;flex-direction:column;gap:3.5rem">
          <div>
            <button type="button" class="btn-link-gold" style="color:#63B3ED;margin-bottom:1.5rem" data-route="services" data-cat="${service.categoryId}">
              ${icon('ArrowLeft', 16)}
              <span>Back to ${escapeHtml(service.categoryName)}</span>
            </button>

            <div class="svc-detail-hero">
              <div style="max-width:46rem">
                <div style="display:inline-flex;align-items:center;gap:0.75rem;margin-bottom:1rem">
                  <span class="service-icon-box" style="width:3rem;height:3rem">${icon(service.iconName, 24)}</span>
                  <span style="font-size:0.875rem;font-weight:500;color:#63B3ED">${escapeHtml(service.categoryName)}</span>
                </div>
                <h1 class="font-display" style="font-size:clamp(2rem,4vw,3.15rem);font-weight:700;color:#F5F8FF">${escapeHtml(service.name)}</h1>
                <p style="margin-top:1rem;font-size:1.0625rem;color:rgba(245,248,255,0.84);line-height:1.68">${escapeHtml(service.overview)}</p>
              </div>
              <div style="flex-shrink:0;display:flex;flex-direction:column;gap:0.65rem">
                <button type="button" class="btn-primary" data-route="contact" data-preselect="${escapeHtml(service.name)}">
                  <span>Request ${escapeHtml(service.name)}</span>
                  ${icon('ArrowRight', 16)}
                </button>
                <p style="font-size:0.75rem;color:rgba(99,179,237,0.85);text-align:center">Pre-selects ${escapeHtml(service.name)} in inquiry form</p>
              </div>
            </div>
          </div>

          <section aria-label="${escapeHtml(service.name)} Interactive Growth Visualization" class="visualizer-card">
            <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:1rem;padding-bottom:1.5rem;border-bottom:1px solid rgba(99,179,237,0.16)">
              <div>
                <p style="font-size:0.75rem;font-weight:500;color:#FF923D;margin-bottom:0.25rem">Interactive Service Growth Visualization</p>
                <h2 class="font-display" style="font-weight:700;font-size:clamp(1.5rem,2.6vw,1.875rem);color:#F5F8FF">
                  How ${escapeHtml(service.name)} Drives Business Growth
                </h2>
                <p style="margin-top:0.35rem;font-size:0.875rem;color:#63B3ED">
                  Select any stage in the pipeline below to inspect inputs, outputs, and relative trajectory.
                </p>
              </div>
              <p style="font-size:0.75rem;color:rgba(99,179,237,0.85);max-width:19rem">
                ${escapeHtml(service.growthChartCaption)} · Illustrative model (no guaranteed growth percentages).
              </p>
            </div>

            <div class="pipeline-grid">
              ${stages.map((st, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx <= activeIdx;
                return `
                  <button type="button" class="pipeline-step-btn ${isActive ? 'is-active' : isPassed ? 'is-passed' : ''}" data-growth-stage="${idx}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.5rem">
                      <span class="font-mono tabular-nums" style="font-size:0.75rem;font-weight:600;color:${isActive ? '#F5C16C' : '#63B3ED'}">Step ${st.step}</span>
                      ${idx < stages.length - 1 ? `<span style="color:${isActive ? '#FF923D' : 'rgba(99,179,237,0.5)'}">${icon('ArrowRight', 14)}</span>` : ''}
                    </div>
                    <p class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF;line-height:1.3">${escapeHtml(st.title)}</p>
                    <div class="pipeline-bar-track">
                      <div class="pipeline-bar-fill" style="width:${isPassed ? '100%' : '20%'};background:${isActive ? 'linear-gradient(90deg,#FF923D,#F5C16C)' : '#2583E8'}"></div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="visualizer-lower-grid">
              <div style="border-radius:0.75rem;background:rgba(7,22,41,0.85);border:1px solid rgba(99,179,237,0.2);padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem">
                    <span class="font-mono tabular-nums" style="font-size:0.75rem;color:#FF923D">Stage ${activeStage.step} of 0${stages.length}</span>
                    <span class="font-mono tabular-nums" style="font-size:0.75rem;color:#63B3ED">Index ${activeStage.momentumIndex}/100</span>
                  </div>
                  <h3 class="font-display" style="margin-top:0.5rem;font-weight:700;font-size:1.25rem;color:#F5F8FF">${escapeHtml(activeStage.title)}</h3>
                  <p style="margin-top:0.5rem;font-size:0.875rem;color:rgba(245,248,255,0.82);line-height:1.6">${escapeHtml(activeStage.summary)}</p>
                </div>
                <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid rgba(99,179,237,0.15);display:flex;flex-direction:column;gap:0.75rem">
                  <div style="display:flex;align-items:flex-start;gap:0.625rem">
                    <span style="color:#63B3ED;margin-top:0.15rem">${icon('Layers', 16)}</span>
                    <div>
                      <p style="font-size:0.75rem;font-weight:600;color:#63B3ED">Key Stage Inputs</p>
                      <p style="font-size:0.875rem;color:rgba(245,248,255,0.9)">${escapeHtml(activeStage.input)}</p>
                    </div>
                  </div>
                  <div style="display:flex;align-items:flex-start;gap:0.625rem">
                    <span style="color:#FF923D;margin-top:0.15rem">${icon('CheckCircle2', 16)}</span>
                    <div>
                      <p style="font-size:0.75rem;font-weight:600;color:#F5C16C">Tangible Output</p>
                      <p style="font-size:0.875rem;color:rgba(245,248,255,0.9)">${escapeHtml(activeStage.output)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div style="border-radius:0.75rem;background:rgba(7,22,41,0.85);border:1px solid rgba(99,179,237,0.2);padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.75rem">
                  <p class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF">Stage-by-Stage Momentum &amp; Visibility Progression</p>
                  <div style="display:flex;align-items:center;gap:1rem;font-size:0.75rem">
                    <span style="display:inline-flex;align-items:center;gap:0.375rem;color:#F5C16C">
                      <span style="width:10px;height:2px;background:#FF923D;display:inline-block"></span>Channel Momentum
                    </span>
                    <span style="display:inline-flex;align-items:center;gap:0.375rem;color:#63B3ED">
                      <span style="width:10px;height:2px;background:#63B3ED;display:inline-block"></span>Visibility Index
                    </span>
                  </div>
                </div>
                ${renderInteractiveChart({
                  id: `svc-${service.id}`,
                  data: chartData,
                  primaryKey: 'momentum',
                  secondaryKey: 'visibility',
                  primaryLabel: 'Channel Momentum (Illustrative)',
                  secondaryLabel: 'Visibility Index (Illustrative)',
                  height: 215,
                })}
              </div>
            </div>
          </section>

          <div class="two-col-cards">
            <div class="glass-panel" style="padding:1.75rem">
              <div style="display:flex;align-items:center;gap:0.625rem;margin-bottom:1.25rem">
                <span style="color:#FF923D">${icon('Target', 20)}</span>
                <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF">Service Objectives</h2>
              </div>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.875rem">
                ${service.objectives.map((item, idx) => `
                  <li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.9375rem;color:rgba(245,248,255,0.85);line-height:1.6">
                    <span class="font-mono tabular-nums" style="font-size:0.75rem;color:#F5C16C;margin-top:0.25rem;flex-shrink:0">0${idx + 1}</span>
                    <span>${escapeHtml(item)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            <div class="glass-panel" style="padding:1.75rem">
              <div style="display:flex;align-items:center;gap:0.625rem;margin-bottom:1.25rem">
                <span style="color:#63B3ED">${icon('Sparkles', 20)}</span>
                <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF">Key Business Benefits</h2>
              </div>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.875rem">
                ${service.benefits.map((b) => `
                  <li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.9375rem;color:rgba(245,248,255,0.85);line-height:1.6">
                    <span style="color:#FF923D;margin-top:0.15rem;flex-shrink:0">${icon('CheckCircle2', 18)}</span>
                    <span>${escapeHtml(b)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <div class="glass-panel" style="padding:1.75rem">
            <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF;margin-bottom:1.5rem">
              Our Working Process for ${escapeHtml(service.name)}
            </h2>
            <div class="four-col-process">
              ${service.workingProcess.map((step, idx) => `
                <div style="border-radius:0.75rem;background:rgba(7,22,41,0.85);border:1px solid rgba(99,179,237,0.16);padding:1.25rem">
                  <p class="font-mono tabular-nums" style="font-size:0.75rem;color:#FF923D;margin-bottom:0.5rem">Phase 0${idx + 1}</p>
                  <h3 class="font-display" style="font-weight:600;font-size:1rem;color:#F5F8FF">${escapeHtml(step.title)}</h3>
                  <p style="margin-top:0.5rem;font-size:0.875rem;color:rgba(99,179,237,0.9);line-height:1.6">${escapeHtml(step.detail)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          ${related.length ? `
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.5rem">
                <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF">Complementary Services</h2>
                <button type="button" class="btn-link-gold" data-route="services">Explore All 34 Services</button>
              </div>
              <div class="services-grid" style="margin-top:0">
                ${related.map((rel) => `
                  <button type="button" class="glass-panel" style="text-align:left;padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between" data-route="service-detail" data-slug="${rel.slug}">
                    <div>
                      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem">
                        <span class="service-icon-box" style="width:2.25rem;height:2.25rem">${icon(rel.iconName, 16)}</span>
                        <span style="font-size:0.75rem;color:#63B3ED">${escapeHtml(rel.categoryName)}</span>
                      </div>
                      <h3 class="font-display" style="font-weight:600;font-size:1.125rem;color:#F5F8FF">${escapeHtml(rel.name)}</h3>
                      <p style="margin-top:0.5rem;font-size:0.875rem;color:rgba(245,248,255,0.75);line-height:1.5">${escapeHtml(rel.shortDescription)}</p>
                    </div>
                    <span class="btn-link-gold" style="margin-top:1rem;font-size:0.75rem">
                      <span>Inspect Growth Blueprint</span>
                      ${icon('ArrowRight', 14)}
                    </span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderBlogListPage() {
    const categories = ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
    const filtered = state.blogFilterCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === state.blogFilterCategory);

    return `
      <div style="padding:6rem 0 6rem">
        <div class="container">
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Home / Blog</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3.25rem);font-weight:700;color:#F5F8FF">
            Digital Growth <span class="text-gradient-gold">Insights &amp; Guides.</span>
          </h1>
          <p class="section-lead" style="max-width:42rem">
            Six comprehensive playbooks exploring technical SEO, Generative Engine Optimization, guest posting, paid search vs social media, and compounding content strategy.
          </p>

          <div role="tablist" aria-label="Blog Categories" class="segmented-tabs" style="margin-top:2rem">
            ${categories.map((cat) => `
              <button type="button" role="tab" aria-selected="${state.blogFilterCategory === cat}" class="tab-btn ${state.blogFilterCategory === cat ? 'is-active' : ''}" data-blog-cat="${escapeHtml(cat)}">
                ${escapeHtml(cat)}
              </button>
            `).join('')}
          </div>

          <div class="blog-grid" style="margin-top:2.5rem">
            ${filtered.map((article) => `
              <article class="blog-card">
                <button type="button" class="blog-card-media" data-route="blog-detail" data-slug="${article.slug}">
                  <img src="${article.coverImage}" alt="${escapeHtml(article.coverAlt)}" class="blog-card-img" />
                  <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(7,22,41,0.8) 100%)"></div>
                </button>
                <div class="blog-card-body">
                  <div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-size:0.75rem;color:#63B3ED">
                      <span>${escapeHtml(article.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span class="font-mono tabular-nums">${escapeHtml(article.readingTime)}</span>
                    </div>
                    <h2 class="font-display" style="margin-top:0.65rem;font-weight:700;font-size:1.25rem;color:#F5F8FF;line-height:1.35">
                      <button type="button" style="text-align:left" data-route="blog-detail" data-slug="${article.slug}">${escapeHtml(article.title)}</button>
                    </h2>
                    <p style="margin-top:0.75rem;font-size:0.875rem;color:rgba(245,248,255,0.78);line-height:1.6">${escapeHtml(article.excerpt)}</p>
                  </div>
                  <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid rgba(99,179,237,0.15);display:flex;align-items:center;justify-content:space-between;gap:0.75rem">
                    <span style="font-size:0.75rem;color:rgba(99,179,237,0.85)">${escapeHtml(article.publishedDatePlaceholder)}</span>
                    <button type="button" class="btn-link-gold" data-route="blog-detail" data-slug="${article.slug}">
                      <span>Read Article</span>
                      ${icon('ArrowRight', 15)}
                    </button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderBlogDetailPage(slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (!article) {
      return `
        <div class="container" style="padding:8rem 1rem 6rem;text-align:center;max-width:44rem">
          <h1 class="font-display" style="font-size:2rem;font-weight:700;color:#F5F8FF">Article Not Found</h1>
          <p style="margin-top:0.75rem;color:#63B3ED">Return to our editorial archive to read all six growth playbooks.</p>
          <button type="button" class="btn-primary" style="margin-top:1.5rem" data-route="blog">View All Articles</button>
        </div>
      `;
    }

    const related = article.relatedSlugs
      .map((rs) => BLOG_ARTICLES.find((a) => a.slug === rs))
      .filter(Boolean);

    return `
      <article style="padding:6rem 0 6rem">
        <div class="container">
          <button type="button" class="btn-link-gold" style="color:#63B3ED;margin-bottom:1.5rem" data-route="blog">
            ${icon('ArrowLeft', 16)}
            <span>Back to All Growth Articles</span>
          </button>

          <header style="max-width:56rem">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.625rem;font-size:0.8125rem;color:#63B3ED">
              <span style="font-weight:600;color:#F5C16C">${escapeHtml(article.category)}</span>
              <span aria-hidden="true">·</span>
              <span class="font-mono tabular-nums">${escapeHtml(article.readingTime)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(article.publishedDatePlaceholder)}</span>
            </div>

            <h1 class="font-display" style="margin-top:0.75rem;font-size:clamp(2rem,4vw,3.15rem);font-weight:700;line-height:1.1;color:#F5F8FF">
              ${escapeHtml(article.title)}
            </h1>
            <p style="margin-top:1.25rem;font-size:1.0625rem;color:rgba(245,248,255,0.84);line-height:1.68">
              ${escapeHtml(article.excerpt)}
            </p>

            <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(99,179,237,0.16);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem">
              <div>
                <p style="font-size:0.875rem;font-weight:600;color:#F5F8FF">${escapeHtml(article.authorPlaceholder)}</p>
                <p style="font-size:0.75rem;color:#63B3ED">${escapeHtml(article.authorRolePlaceholder)}</p>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.625rem">
                <button type="button" class="flip-btn" style="padding:0.5rem 0.875rem;color:#F5F8FF" data-copy-article-link="${article.slug}">
                  ${icon('Copy', 14)}
                  <span>Copy Link</span>
                </button>
                <button type="button" class="flip-btn" style="padding:0.5rem 0.875rem;color:#F5F8FF" data-share-article="${article.slug}">
                  ${icon('Share2', 14)}
                  <span>Share Article</span>
                </button>
              </div>
            </div>
          </header>

          <figure style="margin:2.25rem 0 0;border-radius:1rem;overflow:hidden;border:1px solid rgba(99,179,237,0.2);max-height:480px">
            <img src="${article.coverImage}" alt="${escapeHtml(article.coverAlt)}" style="width:100%;max-height:480px;object-fit:cover" />
          </figure>

          <div class="blog-article-layout">
            <aside class="toc-sidebar">
              <div style="display:flex;align-items:center;gap:0.5rem;color:#F5C16C;margin-bottom:1rem">
                ${icon('BookOpen', 16)}
                <h2 class="font-display" style="font-weight:600;font-size:0.875rem;color:#F5F8FF">
                  Table of Contents (${article.blocks.length + 1} Headings)
                </h2>
              </div>
              <nav aria-label="Article Table of Contents">
                <ul class="toc-list">
                  ${article.blocks.map((b) => `
                    <li style="${b.level === 3 ? 'padding-left:1rem;' : ''}">
                      <button type="button" class="toc-link" style="color:${b.level === 2 ? 'rgba(245,248,255,0.92);font-weight:500' : 'rgba(99,179,237,0.85)'}" data-scroll-heading="${b.id}">
                        ${escapeHtml(b.heading)}
                      </button>
                    </li>
                  `).join('')}
                </ul>
              </nav>
              <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(99,179,237,0.16)">
                <p style="font-size:0.75rem;color:#63B3ED;margin-bottom:0.75rem">Want help applying these strategies to your business?</p>
                <button type="button" class="btn-primary" style="width:100%;padding:0.65rem 1rem;font-size:0.75rem" data-route="contact">Discuss Your Growth Roadmap</button>
              </div>
            </aside>

            <div class="article-prose">
              ${article.blocks.map((b, idx) => `
                <section id="${b.id}" style="scroll-margin-top:6rem">
                  ${b.level === 2
                    ? `<h2 class="font-display">${escapeHtml(b.heading)}</h2>`
                    : `<h3 class="font-display">${escapeHtml(b.heading)}</h3>`}
                  ${b.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                  ${b.bulletPoints ? `<ul>${b.bulletPoints.map((bp) => `<li>${escapeHtml(bp)}</li>`).join('')}</ul>` : ''}
                  ${b.internalServiceLink ? `
                    <div class="article-service-callout">
                      <div>
                        <p style="font-size:0.75rem;font-weight:500;color:#63B3ED">Related Service Blueprint</p>
                        <p style="font-size:0.875rem;color:rgba(245,248,255,0.9);margin-top:0.2rem">${escapeHtml(b.internalServiceLink.context)}</p>
                      </div>
                      <button type="button" class="btn-primary" style="padding:0.55rem 1rem;font-size:0.75rem" data-route="service-detail" data-slug="${b.internalServiceLink.slug}">
                        <span>${escapeHtml(b.internalServiceLink.label)}</span>
                        ${icon('ArrowRight', 14)}
                      </button>
                    </div>
                  ` : ''}
                </section>
                ${idx === article.insertSecondaryAfterIndex ? `
                  <figure style="margin:1rem 0;border-radius:1rem;overflow:hidden;border:1px solid rgba(99,179,237,0.2);background:rgba(11,32,59,0.6)">
                    <img src="${article.secondaryImage}" alt="${escapeHtml(article.secondaryAlt)}" style="width:100%;aspect-ratio:16/9;object-fit:cover" />
                    <figcaption style="padding:0.75rem 1.25rem;font-size:0.75rem;color:#63B3ED">${escapeHtml(article.secondaryCaption)}</figcaption>
                  </figure>
                ` : ''}
              `).join('')}
            </div>
          </div>

          <section style="margin-top:5rem;padding-top:3rem;border-top:1px solid rgba(99,179,237,0.16)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.75rem">
              <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF">Related Growth Articles</h2>
              <button type="button" class="btn-link-gold" data-route="blog">Browse All 6 Guides</button>
            </div>
            <div class="blog-grid">
              ${related.map((rel) => `
                <article class="blog-card">
                  <button type="button" class="blog-card-media" data-route="blog-detail" data-slug="${rel.slug}">
                    <img src="${rel.coverImage}" alt="${escapeHtml(rel.coverAlt)}" class="blog-card-img" />
                  </button>
                  <div class="blog-card-body">
                    <div>
                      <p style="font-size:0.75rem;color:#63B3ED">${escapeHtml(rel.category)} · <span class="font-mono">${escapeHtml(rel.readingTime)}</span></p>
                      <h3 class="font-display" style="margin-top:0.5rem;font-weight:600;font-size:1rem;color:#F5F8FF">
                        <button type="button" style="text-align:left" data-route="blog-detail" data-slug="${rel.slug}">${escapeHtml(rel.title)}</button>
                      </h3>
                    </div>
                    <button type="button" class="btn-link-gold" style="margin-top:1rem;font-size:0.75rem" data-route="blog-detail" data-slug="${rel.slug}">
                      <span>Read Guide</span>
                      ${icon('ArrowRight', 14)}
                    </button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      </article>
    `;
  }

  function renderFaqPage() {
    return `
      <div style="padding-top:5rem">
        <div class="container" style="padding-top:2.5rem;padding-bottom:0.5rem">
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Home / FAQs</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3.25rem);font-weight:700;color:#F5F8FF">
            Answers on Strategy, <span class="text-gradient-gold">Execution &amp; Transparency.</span>
          </h1>
        </div>
        ${renderFaqAccordion(null)}
        <section class="section-dark" style="padding:3.5rem 0">
          <div class="container" style="text-align:center;max-width:46rem">
            <h2 class="font-display" style="font-weight:700;font-size:1.5rem;color:#F5F8FF">Have a Specific Question About Your Market?</h2>
            <p class="section-lead">Send your website and goals via our inquiry form to preview how our team scopes new engagements.</p>
            <button type="button" class="btn-primary" style="margin-top:1.5rem" data-route="contact">
              <span>Open Business Inquiry Form</span>
              ${icon('ArrowRight', 16)}
            </button>
          </div>
        </section>
      </div>
    `;
  }

  function renderContactPage() {
    const infoStrip = [
      { iconName: 'Mail', label: 'Email (Placeholder)', val: 'hello@beaconscale.example' },
      { iconName: 'Phone', label: 'Phone / WhatsApp (Demo)', val: '+1 (555) 019-4820' },
      { iconName: 'MapPin', label: 'Global Hubs (Placeholder)', val: 'London · New York · Singapore' },
      { iconName: 'Globe', label: 'Availability', val: 'International Remote Teams' },
    ];
    return `
      <div style="padding-top:5rem">
        <div class="container" style="padding-top:2.5rem;padding-bottom:0.5rem">
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Home / Contact</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3.25rem);font-weight:700;color:#F5F8FF">
            Start a Growth <span class="text-gradient-gold">Conversation.</span>
          </h1>
        </div>
        <div class="container container-narrow" style="margin-top:2rem">
          <div class="metrics-grid">
            ${infoStrip.map((it) => `
              <div class="metric-card" style="padding:1rem">
                <span style="color:#FF923D;display:block;margin-bottom:0.5rem">${icon(it.iconName, 16)}</span>
                <p style="font-size:0.75rem;color:#63B3ED">${it.label}</p>
                <p style="font-size:0.875rem;font-weight:600;color:#F5F8FF;margin-top:0.2rem">${it.val}</p>
              </div>
            `).join('')}
          </div>
        </div>
        ${renderContactForm()}
      </div>
    `;
  }

  function renderLegalPage(type) {
    const titles = {
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cookies: 'Cookie Policy',
    };

    let bodyHtml = '';
    if (type === 'privacy') {
      bodyHtml = `
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">1. Information Collected Through the Business Inquiry Form</h2>
          <p>In a live production deployment, a business inquiry form such as the one featured on BeaconScale is designed to collect contact and organizational details voluntarily provided by prospective clients, including:</p>
          <ul style="margin-top:0.75rem;padding-left:1.5rem;display:flex;flex-direction:column;gap:0.4rem">
            <li>Full Name, Email Address, and Phone / WhatsApp Number</li>
            <li>Business Name, Website URL, and Facebook Page URL or Name</li>
            <li>Business Industry and Selected Marketing Services of Interest</li>
            <li>Narrative context regarding business background and growth goals</li>
          </ul>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">2. Why Inquiry Information Would Be Collected</h2>
          <p>When connected to an agency CRM or inbox in production, these details allow strategists to review your website, understand your industry context, prepare relevant service recommendations, and respond to your inquiry accurately.</p>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">3. How This Static Frontend Handles Form Data</h2>
          <p>This website operates strictly as a static frontend-only application with no backend server, database, or email relay. Any information you type into the Contact form is validated locally inside your browser session solely to demonstrate form validation and confirmation UX. Reloading or closing the tab clears the temporary state.</p>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">4. Production Customization Guidance</h2>
          <p>Before launching this site for a real agency, replace these placeholder clauses with verified data controller details, retention schedules, third-party processor disclosures, and jurisdiction-specific rights reviewed by qualified legal counsel.</p>
        </section>
      `;
    } else if (type === 'terms') {
      bodyHtml = `
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">1. Scope of Demonstration Template</h2>
          <p>All service descriptions, interactive growth trajectory charts, sample testimonials, and editorial guides displayed on this site are provided as editable agency showcase material.</p>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">2. No Guaranteed Marketing Outcomes</h2>
          <p>Interactive service flow diagrams and trajectory curves illustrate conceptual marketing stages rather than guaranteed traffic, ranking, or revenue percentages. Actual marketing performance depends on market competition, product fit, budget, and execution consistency.</p>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">3. Intellectual Property &amp; Editorial Content</h2>
          <p>Replace brand names, contact placeholders, and policy clauses with your organization&apos;s verified legal entity terms prior to commercial launch.</p>
        </section>
      `;
    } else {
      bodyHtml = `
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">1. How Cookies &amp; Local Storage Work Here</h2>
          <p>This static frontend-only application does not inject third-party advertising trackers, retargeting pixels, or cross-site analytics cookies. Browser history state is used purely to navigate smoothly between pages.</p>
        </section>
        <section>
          <h2 class="font-display" style="font-size:1.5rem;font-weight:700;color:#F5F8FF;margin-bottom:0.75rem">2. Integrating Analytics in Production</h2>
          <p>If you connect GA4, Meta Pixel, Google Ads tags, or consent management banners in a live deployment, update this Cookie Policy to list each script, its purpose, retention duration, and opt-out mechanism.</p>
        </section>
      `;
    }

    return `
      <div style="padding:7rem 0 6rem">
        <div class="container container-legal">
          <button type="button" class="btn-link-gold" style="color:#63B3ED;margin-bottom:1.5rem" data-route="home">
            ${icon('ArrowLeft', 16)}
            <span>Back to Home</span>
          </button>
          <p style="font-size:0.875rem;font-weight:500;color:#63B3ED">Legal Documentation · Editable Placeholder Copy</p>
          <h1 class="font-display" style="margin-top:0.5rem;font-size:clamp(2.25rem,4vw,3rem);font-weight:700;color:#F5F8FF">${titles[type]}</h1>
          <p style="margin-top:0.75rem;font-size:0.75rem;color:rgba(99,179,237,0.85)">Last Updated: December 2026 (Template Placeholder Date)</p>

          <div style="margin-top:1.75rem;border-radius:1rem;background:rgba(16,44,80,0.75);border:1px solid rgba(255,146,61,0.45);padding:1.25rem;display:flex;align-items:flex-start;gap:0.75rem">
            <span style="color:#FF923D;margin-top:0.15rem;flex-shrink:0">${icon('AlertTriangle', 20)}</span>
            <p style="font-size:0.875rem;color:rgba(245,248,255,0.88);line-height:1.65">
              <strong>Template Notice:</strong> This document is editable placeholder copy provided for a static frontend agency demonstration website. It does not constitute legal advice and does not claim GDPR, CCPA, or regional statutory compliance without formal legal review tailored to your actual business operations.
            </p>
          </div>

          <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.5rem">
            ${['privacy', 'terms', 'cookies'].map((tab) => `
              <button type="button" class="tab-btn ${type === tab ? 'is-active' : ''}" style="${type !== tab ? 'background:#0B203B;border:1px solid rgba(99,179,237,0.25)' : ''}" data-route="${tab}">
                ${titles[tab]}
              </button>
            `).join('')}
          </div>

          <div style="margin-top:2.5rem;display:flex;flex-direction:column;gap:2rem;font-size:1rem;color:rgba(245,248,255,0.84);line-height:1.7">
            ${bodyHtml}
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     MAIN RENDER & INTERACTIVE CONTROLLER
     ========================================================================== */
  function renderApp() {
    renderHeader();
    renderFooter();

    const root = document.getElementById('app-root');
    if (!root) return;

    const r = state.route;
    let html = '';
    if (r.name === 'home') html = renderHomePage();
    else if (r.name === 'about') html = renderAboutPage();
    else if (r.name === 'services') html = renderServicesPage();
    else if (r.name === 'service-detail') html = renderServiceDetailPage(r.slug);
    else if (r.name === 'blog') html = renderBlogListPage();
    else if (r.name === 'blog-detail') html = renderBlogDetailPage(r.slug);
    else if (r.name === 'faqs') html = renderFaqPage();
    else if (r.name === 'contact') html = renderContactPage();
    else if (r.name === 'privacy' || r.name === 'terms' || r.name === 'cookies') html = renderLegalPage(r.name);

    root.innerHTML = `<div class="page-fade-in">${html}</div>`;
    initAnimatedCounters();
    attachHeroParallax();
  }

  function initAnimatedCounters() {
    const els = document.querySelectorAll('[data-counter-target]');
    if (!els.length) return;

    const animateEl = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.counterTarget || '0');
      const suffix = el.dataset.counterSuffix || '';
      if (prefersReducedMotion()) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      let frame = 0;
      const total = 30;
      const timer = window.setInterval(() => {
        frame += 1;
        const progress = Math.min(frame / total, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (frame >= total) window.clearInterval(timer);
      }, 24);
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach(animateEl);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    els.forEach((el) => observer.observe(el));
  }

  function attachHeroParallax() {
    const hero = document.getElementById('home');
    if (!hero || prefersReducedMotion()) return;
    const bg = document.getElementById('hero-parallax-bg');
    const glow = document.getElementById('hero-pointer-glow');
    const card = document.getElementById('hero-viz-card');

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const px = nx * 24;
      const py = ny * 18;
      if (bg) bg.style.transform = `translate3d(${px * -0.4}px, ${py * -0.4}px, 0) scale(1.06)`;
      if (card) card.style.transform = `translate3d(${px * 0.35}px, ${py * 0.35}px, 0)`;
      if (glow) {
        glow.style.background = `radial-gradient(620px circle at calc(55% + ${px * 2}px) calc(42% + ${py * 2}px), rgba(37,131,232,0.16), transparent 65%)`;
      }
    });
  }

  function validateInquiry(v) {
    const errors = {};
    if (!v.fullName.trim() || v.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!v.email.trim()) errors.email = 'Please enter an email address.';
    else if (!emailRe.test(v.email.trim())) errors.email = 'Please provide a valid email address (e.g. name@company.com).';

    const digits = v.phone.replace(/[\s\-().+]/g, '');
    if (!v.phone.trim()) errors.phone = 'Please enter a phone or WhatsApp number.';
    else if (!/^\d{7,15}$/.test(digits)) errors.phone = 'Please enter a valid phone number (7–15 digits).';

    if (!v.businessName.trim()) errors.businessName = 'Please enter your business or brand name.';

    if (v.websiteUrl.trim()) {
      const cand = /^https?:\/\//i.test(v.websiteUrl.trim()) ? v.websiteUrl.trim() : `https://${v.websiteUrl.trim()}`;
      try {
        const u = new URL(cand);
        if (!u.hostname.includes('.')) errors.websiteUrl = 'Please enter a valid website URL (e.g. https://example.com).';
      } catch {
        errors.websiteUrl = 'Please enter a valid website URL (e.g. https://example.com).';
      }
    }

    if (v.facebookPage.trim() && v.facebookPage.trim().includes('http')) {
      try {
        new URL(v.facebookPage.trim());
      } catch {
        errors.facebookPage = 'If entering a full URL, please check its format.';
      }
    }

    if (!v.industry) errors.industry = 'Please select your business industry.';
    if (!v.selectedServices.length) errors.selectedServices = 'Please select at least one service you are interested in.';
    if (!v.aboutBusiness.trim() || v.aboutBusiness.trim().length < 15) errors.aboutBusiness = 'Please share a brief overview of your business (at least 15 characters).';
    if (!v.growthGoals.trim() || v.growthGoals.trim().length < 10) errors.growthGoals = 'Please describe your main growth goals.';
    return errors;
  }

  /* Global Delegated Event Listeners */
  document.addEventListener('click', (e) => {
    const target = e.target.closest('button, a');
    if (!target) {
      const dd = document.getElementById('services-dropdown-wrap');
      if (dd && !dd.contains(e.target)) dd.classList.remove('is-open');
      return;
    }

    if (target.id === 'services-dropdown-btn') {
      const wrap = document.getElementById('services-dropdown-wrap');
      if (wrap) {
        const isOpen = wrap.classList.toggle('is-open');
        target.setAttribute('aria-expanded', String(isOpen));
      }
      return;
    }

    if (target.id === 'mobile-menu-toggle') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      renderHeader();
      return;
    }

    if (target.id === 'mobile-services-toggle') {
      state.mobileServicesOpen = !state.mobileServicesOpen;
      renderHeader();
      return;
    }

    if (target.dataset.route) {
      e.preventDefault();
      const name = target.dataset.route;
      const routeObj = { name };
      if (target.dataset.cat) routeObj.category = target.dataset.cat;
      if (target.dataset.slug) routeObj.slug = target.dataset.slug;
      if (target.dataset.preselect) routeObj.preselectedService = target.dataset.preselect;
      navigateTo(routeObj);
      return;
    }

    if (target.dataset.action === 'scroll-services') {
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      else navigateTo({ name: 'services' });
      return;
    }

    if (target.dataset.aboutPillar) {
      state.aboutPillar = target.dataset.aboutPillar;
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        aboutEl.outerHTML = renderAboutSection(state.route.name === 'home');
        initAnimatedCounters();
      }
      return;
    }

    if (target.dataset.serviceCat) {
      state.selectedServiceCategory = target.dataset.serviceCat;
      const svcEl = document.getElementById('services');
      if (svcEl) svcEl.outerHTML = renderServicesSection();
      return;
    }

    if (target.id === 'service-search-clear' || target.id === 'reset-service-filters') {
      state.serviceSearchQuery = '';
      if (target.id === 'reset-service-filters') state.selectedServiceCategory = 'all';
      const svcEl = document.getElementById('services');
      if (svcEl) svcEl.outerHTML = renderServicesSection();
      return;
    }

    if (target.dataset.flipCard) {
      const cardId = target.dataset.flipCard;
      const wrap = document.querySelector(`.service-card-wrap[data-card-id="${cardId}"]`);
      if (state.flippedServiceIds.has(cardId)) {
        state.flippedServiceIds.delete(cardId);
        if (wrap) wrap.classList.remove('is-flipped');
      } else {
        state.flippedServiceIds.add(cardId);
        if (wrap) wrap.classList.add('is-flipped');
      }
      return;
    }

    if (target.dataset.growthStage !== undefined) {
      state.activeGrowthStageIndex = Number(target.dataset.growthStage);
      renderApp();
      return;
    }

    if (target.dataset.workStep !== undefined) {
      state.activeWorkStepIndex = Number(target.dataset.workStep);
      const hw = document.getElementById('how-we-work');
      if (hw) hw.outerHTML = renderHowWeWorkSection();
      return;
    }

    if (target.id === 'testimonial-prev') {
      state.testimonialIndex =
        state.testimonialIndex === 0 ? SAMPLE_TESTIMONIALS.length - 1 : state.testimonialIndex - 1;
      const sec = target.closest('section');
      if (sec) sec.outerHTML = renderTestimonialsCarousel();
      return;
    }

    if (target.id === 'testimonial-next') {
      state.testimonialIndex =
        state.testimonialIndex === SAMPLE_TESTIMONIALS.length - 1 ? 0 : state.testimonialIndex + 1;
      const sec = target.closest('section');
      if (sec) sec.outerHTML = renderTestimonialsCarousel();
      return;
    }

    if (target.dataset.testimonialDot !== undefined) {
      state.testimonialIndex = Number(target.dataset.testimonialDot);
      const sec = target.closest('section');
      if (sec) sec.outerHTML = renderTestimonialsCarousel();
      return;
    }

    if (target.dataset.blogCat) {
      state.blogFilterCategory = target.dataset.blogCat;
      renderApp();
      return;
    }

    if (target.dataset.scrollHeading) {
      const el = document.getElementById(target.dataset.scrollHeading);
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    if (target.dataset.copyArticleLink) {
      const slug = target.dataset.copyArticleLink;
      const url = `${window.location.origin}${window.location.pathname}#blog/${slug}`;
      navigator.clipboard?.writeText(url).then(() => {
        const span = target.querySelector('span');
        if (span) {
          span.textContent = 'Link Copied';
          window.setTimeout(() => { span.textContent = 'Copy Link'; }, 2400);
        }
      });
      return;
    }

    if (target.dataset.shareArticle) {
      const art = BLOG_ARTICLES.find((a) => a.slug === target.dataset.shareArticle);
      if (!art) return;
      const url = `${window.location.origin}${window.location.pathname}#blog/${art.slug}`;
      const text = `${art.title} — ${art.excerpt} (${url})`;
      if (navigator.share) {
        navigator.share({ title: art.title, text: art.excerpt, url }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(text).then(() => {
          const span = target.querySelector('span');
          if (span) {
            span.textContent = 'Share Snippet Copied';
            window.setTimeout(() => { span.textContent = 'Share Article'; }, 2400);
          }
        });
      }
      return;
    }

    if (target.dataset.faqToggle) {
      const id = target.dataset.faqToggle;
      state.openFaqId = state.openFaqId === id ? '' : id;
      const sec = document.getElementById('faqs');
      if (sec) sec.outerHTML = renderFaqAccordion(state.route.name === 'home' ? 6 : null);
      return;
    }

    if (target.dataset.toggleService) {
      const name = target.dataset.toggleService;
      const list = state.contact.values.selectedServices;
      const idx = list.indexOf(name);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(name);
      state.contact.errors.selectedServices = undefined;
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.outerHTML = renderContactForm();
      return;
    }

    if (target.id === 'clear-selected-services') {
      state.contact.values.selectedServices = [];
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.outerHTML = renderContactForm();
      return;
    }

    if (target.id === 'copy-inquiry-summary' && state.contact.submittedSnapshot) {
      const s = state.contact.submittedSnapshot;
      const summary = [
        'BeaconScale Inquiry Preview (Static Frontend Demo)',
        `Name: ${s.fullName}`,
        `Email: ${s.email}`,
        `Phone/WhatsApp: ${s.phone}`,
        `Business: ${s.businessName}`,
        `Website: ${s.websiteUrl || 'Not provided'}`,
        `Facebook Page: ${s.facebookPage || 'Not provided'}`,
        `Industry: ${s.industry}`,
        `Services: ${s.selectedServices.join(', ')}`,
        `About: ${s.aboutBusiness}`,
        `Goals: ${s.growthGoals}`,
      ].join('\n');
      navigator.clipboard?.writeText(summary).then(() => {
        const span = target.querySelector('span');
        if (span) {
          span.textContent = 'Copied Brief Summary';
          window.setTimeout(() => { span.textContent = 'Copy Inquiry Summary'; }, 2400);
        }
      });
      return;
    }

    if (target.id === 'reset-inquiry-form') {
      state.contact.submittedSnapshot = null;
      state.contact.values = {
        fullName: '', email: '', phone: '', businessName: '',
        websiteUrl: '', facebookPage: '', industry: '',
        selectedServices: [], aboutBusiness: '', growthGoals: '',
      };
      state.contact.errors = {};
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.outerHTML = renderContactForm();
    }
  });

  /* Dropdown Hover for Desktop Services Menu */
  document.addEventListener('mouseover', (e) => {
    const wrap = e.target.closest('#services-dropdown-wrap');
    const dd = document.getElementById('services-dropdown-wrap');
    if (dd) {
      if (wrap) dd.classList.add('is-open');
    }

    const hoverTarget = e.target.closest('[data-chart-hover]');
    if (hoverTarget) {
      const cid = hoverTarget.dataset.chartHover;
      const tip = document.getElementById(`tooltip-${cid}`);
      if (tip) {
        tip.innerHTML = `
          <p style="font-weight:600;color:#F5F8FF;margin-bottom:0.2rem">${escapeHtml(hoverTarget.dataset.pointLabel)}</p>
          <p style="color:#F5C16C">${escapeHtml(hoverTarget.dataset.pLabel)}: <strong class="font-mono">${hoverTarget.dataset.pVal}</strong></p>
          <p style="color:#63B3ED">${escapeHtml(hoverTarget.dataset.sLabel)}: <strong class="font-mono">${hoverTarget.dataset.sVal}</strong></p>
        `;
        const leftPct = Math.min(72, Math.max(8, Number(hoverTarget.dataset.ptX)));
        const topPct = Math.max(4, Number(hoverTarget.dataset.ptY) - 18);
        tip.style.left = `${leftPct}%`;
        tip.style.top = `${topPct}%`;
        tip.classList.add('is-visible');
      }
    }
  });

  document.addEventListener('mouseout', (e) => {
    const dd = document.getElementById('services-dropdown-wrap');
    if (dd && !dd.contains(e.relatedTarget)) {
      dd.classList.remove('is-open');
    }
    const hoverTarget = e.target.closest('[data-chart-hover]');
    if (hoverTarget) {
      const tip = document.getElementById(`tooltip-${hoverTarget.dataset.chartHover}`);
      if (tip) tip.classList.remove('is-visible');
    }
  });

  /* Live Inputs (Service Search & Form Fields) */
  document.addEventListener('input', (e) => {
    const target = e.target;
    if (target.id === 'service-search-input') {
      const cursorPos = target.selectionStart;
      state.serviceSearchQuery = target.value;
      const svcEl = document.getElementById('services');
      if (svcEl) {
        svcEl.outerHTML = renderServicesSection();
        const refreshed = document.getElementById('service-search-input');
        if (refreshed) {
          refreshed.focus();
          if (cursorPos != null) refreshed.setSelectionRange(cursorPos, cursorPos);
        }
      }
      return;
    }

    if (target.closest('#business-inquiry-form') && target.name) {
      state.contact.values[target.name] = target.value;
      if (state.contact.errors[target.name]) {
        state.contact.errors[target.name] = undefined;
      }
    }
  });

  document.addEventListener('change', (e) => {
    const target = e.target;
    if (target.closest('#business-inquiry-form') && target.name) {
      state.contact.values[target.name] = target.value;
      if (state.contact.errors[target.name]) {
        state.contact.errors[target.name] = undefined;
      }
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'business-inquiry-form') {
      e.preventDefault();
      const errs = validateInquiry(state.contact.values);
      if (Object.keys(errs).length > 0) {
        state.contact.errors = errs;
        const contactEl = document.getElementById('contact');
        if (contactEl) contactEl.outerHTML = renderContactForm();
        return;
      }

      state.contact.errors = {};
      state.contact.isSubmitting = true;
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.outerHTML = renderContactForm();

      // Documented static frontend-only mock submission handler
      window.setTimeout(() => {
        state.contact.isSubmitting = false;
        state.contact.submittedSnapshot = JSON.parse(JSON.stringify(state.contact.values));
        const nextContactEl = document.getElementById('contact');
        if (nextContactEl) nextContactEl.outerHTML = renderContactForm();
      }, 900);
    }
  });

  /* Scroll Header State & Hash History Sync */
  function updateHeaderScroll() {
    const header = document.getElementById('site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  window.addEventListener('hashchange', () => {
    state.route = hashToRoute(window.location.hash);
    if (state.route.name === 'services') {
      state.selectedServiceCategory = state.route.category || 'all';
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  /* Bootstrap Application */
  document.addEventListener('DOMContentLoaded', () => {
    state.route = hashToRoute(window.location.hash);
    if (state.route.name === 'services') {
      state.selectedServiceCategory = state.route.category || 'all';
    }
    renderApp();
    updateHeaderScroll();
  });
})();
