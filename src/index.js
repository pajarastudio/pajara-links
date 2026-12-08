
const links = [
  {
    icon: "globe",
    title: "Pajara Website",
    description: "Jelajahi layanan dan portofolio resmi kami",
    url: "https://pajara-website.pajarastd.workers.dev"
  },
  {
    icon: "shopping-bag",
    title: "Customer Website",
    description: "Pesan dan pantau perjalanan desain kamu",
    url: "https://pajara-customer.pajarastd.workers.dev/"
  },
  {
    icon: "newspaper",
    title: "Pajara News",
    description: "Informasi, inspirasi, dan edukasi desain",
    url: "https://pajara-news.pajarastd.workers.dev"
  },
  {
    icon: "bot",
    title: "PAJARA AI",
    description: "Customer Care AI 24 jam Pajara Studio",
    url: "https://pajara-ai-seo.pajarastd.workers.dev/"
  },
  {
    icon: "message-circle",
    title: "WhatsApp Pajara Studio",
    description: "Informasi resmi Pajara Studio.",
    url: "https://wa.me/message/TBAFLG4D554PC1"
  },
  {
    icon: "instagram",
    title: "Instagram",
    description: "Ikuti karya dan perjalanan Pajara Studio",
    url: "https://instagram.com/pajarastudio.id"
  },
  {
    icon: "camera",
    title: "Instagram Backup",
    description: "Akun Instagram cadangan Pajara Studio",
    url: "https://instagram.com/pajarastudio.co"
  },
  {
    icon: "tiktok",
    title: "TikTok",
    description: "Temukan konten kreatif Pajara Studio",
    url: "https://www.tiktok.com/@pajarastudio.id"
  }
];

const icons = {
  globe: `
    <circle cx="12" cy="12" r="9"/>
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>
  `,
  "shopping-bag": `
    <path d="M5 8h14l1 13H4L5 8Z"/>
    <path d="M9 9V6a3 3 0 0 1 6 0v3"/>
  `,
  newspaper: `
    <path d="M4 5h14v15H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1-2Z"/>
    <path d="M18 9h3v9a2 2 0 0 1-2 2h-1M7 9h8M7 13h3M7 16h8"/>
  `,
  bot: `
    <path d="M12 8V4"/>
    <circle cx="12" cy="3" r="1"/>
    <rect x="4" y="8" width="16" height="12" rx="3"/>
    <path d="M9 13h.01M15 13h.01M9 17h6"/>
    <path d="M2 13v2M22 13v2"/>
  `,
  "message-circle": `
    <path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.1-4.2A8.5 8.5 0 1 1 21 11.5Z"/>
    <path d="M8 12h.01M12 12h.01M16 12h.01" stroke-width="2.5"/>
  `,
  instagram: `
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>
  `,
  camera: `
    <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/>
    <circle cx="12" cy="13" r="4"/>
  `,
  tiktok: `
    <path d="M14 3v11.2a4.2 4.2 0 1 1-4-4.2"/>
    <path d="M14 3c.6 3.3 2.7 5.2 6 5.5"/>
  `
};

const SITE_URL = "https://pajara-links.pajarastd.workers.dev/";
const LOGO_URL = "https://raw.githubusercontent.com/pajarastudio/pajara-links/main/icon-192.png";

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

function iconSVG(name) {
  return `
    <svg viewBox="0 0 24 24" width="22" height="22"
      fill="none" stroke="currentColor" stroke-width="1.65"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      ${icons[name] || icons.globe}
    </svg>
  `;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Sitemap XML
    if (url.pathname === "/sitemap.xml") {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
  </url>
</urlset>`;

      return new Response(sitemap, {
        headers: {
          "Content-Type": "application/xml; charset=UTF-8",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    // Robots.txt
    if (url.pathname === "/robots.txt") {
      const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml`;

      return new Response(robots, {
        headers: {
          "Content-Type": "text/plain; charset=UTF-8",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    // Halaman tidak ditemukan
    if (url.pathname !== "/") {
      return new Response("Not Found", {
        status: 404,
        headers: {
          "Content-Type": "text/plain; charset=UTF-8"
        }
      });
    }

    const cards = links.map((link, index) => `
      <a class="link-card"
        href="${escapeHTML(link.url)}"
        target="_blank"
        rel="noopener noreferrer"
        style="--i:${index}">
        <span class="link-icon">${iconSVG(link.icon)}</span>
        <span class="link-copy">
          <strong>${escapeHTML(link.title)}</strong>
          <small>${escapeHTML(link.description)}</small>
        </span>
        <span class="arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18"
            fill="none" stroke="currentColor" stroke-width="1.6"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17 17 7M7 7h10v10"/>
          </svg>
        </span>
      </a>
    `).join("");

    const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f4ee">
  <meta name="color-scheme" content="light">

  <meta name="google-site-verification" content="bf5igmY7oAVkRVqJ0qISDIzdQidiyKJWV3qoK739u90">

  <title>Pajara Links — Semua Tautan Resmi Pajara Studio</title>

  <meta
    name="description"
    content="Temukan seluruh tautan resmi Pajara Studio. Akses website, layanan desain, customer care, informasi, dan media sosial Pajara Studio."
  >

  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${SITE_URL}">

  <link rel="icon" type="image/png" href="${LOGO_URL}">
  <link rel="apple-touch-icon" href="${LOGO_URL}">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Pajara Studio">
  <meta property="og:title" content="Pajara Links — Pajara Studio">
  <meta
    property="og:description"
    content="Temukan seluruh tautan resmi Pajara Studio dalam satu tempat."
  >
  <meta property="og:url" content="${SITE_URL}">
  <meta property="og:image" content="${LOGO_URL}">
  <meta property="og:image:alt" content="Logo Pajara Studio">
  <meta property="og:image:type" content="image/png">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="Pajara Links — Pajara Studio">
  <meta
    name="twitter:description"
    content="Temukan seluruh tautan resmi Pajara Studio dalam satu tempat."
  >
  <meta name="twitter:image" content="${LOGO_URL}">

  <!-- Structured Data -->
  <script type="application/ld+json">
  ${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE_URL + "#organization",
        "name": "Pajara Studio",
        "url": "https://pajara-website.pajarastd.workers.dev/",
        "logo": LOGO_URL,
        "sameAs": [
          "https://www.instagram.com/pajarastudio.id/",
          "https://www.instagram.com/pajarastudio.co/",
          "https://www.tiktok.com/@pajarastudio.id"
        ]
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "#website",
        "name": "Pajara Links",
        "url": SITE_URL,
        "publisher": {
          "@id": SITE_URL + "#organization"
        },
        "inLanguage": "id-ID"
      }
    ]
  }, null, 2)}
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">

  <style>
    :root {
      --green: #2f6b45;
      --dark: #214d32;
      --deep: #183b27;
      --brown: #8a6a4a;
      --cream: #f7f4ee;
      --paper: #fffefa;
      --line: #e8e3d9;
      --muted: #77776f;
      --shadow: 0 12px 35px rgba(33,77,50,.055);
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      min-height: 100vh;
      margin: 0;
      color: var(--dark);
      font-family: "DM Sans", sans-serif;
      -webkit-font-smoothing: antialiased;
      background:
        radial-gradient(ellipse at 0% 5%, rgba(47,107,69,.12), transparent 33%),
        radial-gradient(ellipse at 100% 48%, rgba(138,106,74,.10), transparent 34%),
        radial-gradient(ellipse at 50% 100%, rgba(47,107,69,.08), transparent 38%),
        var(--cream);
      background-attachment: fixed;
    }

    body::before {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      background-image: radial-gradient(rgba(33,77,50,.045) .65px, transparent .65px);
      background-size: 8px 8px;
      content: "";
    }

    a {
      -webkit-tap-highlight-color: transparent;
    }

    .page {
      width: min(100% - 38px, 480px);
      margin: 0 auto;
      padding: 54px 0 34px;
    }

    /* PROFILE */

    .profile {
      position: relative;
      margin-bottom: 39px;
      padding: 37px 25px 32px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.85);
      border-radius: 3px 28px 3px 28px;
      background: linear-gradient(145deg, rgba(255,255,255,.85), rgba(255,254,250,.68));
      box-shadow: var(--shadow);
      text-align: center;
      animation: reveal .65s ease both;
    }

    .profile::before,
    .profile::after {
      position: absolute;
      width: 150px;
      height: 150px;
      border: 1px solid rgba(47,107,69,.09);
      border-radius: 50%;
      pointer-events: none;
      content: "";
    }

    .profile::before {
      top: -95px;
      left: -76px;
      box-shadow: 0 0 0 15px rgba(47,107,69,.025), 0 0 0 30px rgba(47,107,69,.02);
    }

    .profile::after {
      right: -92px;
      bottom: -105px;
      box-shadow: 0 0 0 15px rgba(47,107,69,.025), 0 0 0 30px rgba(47,107,69,.02);
    }

    .brand-mark {
      position: relative;
      z-index: 1;
      display: grid;
      width: 88px;
      height: 88px;
      place-items: center;
      margin: 0 auto 22px;
      padding: 7px;
      overflow: hidden;
      border: 1px solid white;
      border-radius: 22px;
      background: white;
      box-shadow: 0 9px 27px rgba(33,77,50,.13);
    }

    .brand-mark img {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 15px;
      object-fit: contain;
    }

    .eyebrow {
      margin: 0 0 11px;
      color: var(--brown);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 2.6px;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      color: var(--dark);
      font-family: "Playfair Display", Georgia, serif;
      font-size: clamp(36px, 9vw, 43px);
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: -1.3px;
    }

    .tagline {
      margin: 13px 0 18px;
      color: var(--green);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.8px;
    }

    .intro {
      max-width: 325px;
      margin: 0 auto;
      color: #73736b;
      font-size: 12px;
      line-height: 1.9;
    }

    /* LINKS */

    .section-heading {
      display: flex;
      align-items: center;
      gap: 13px;
      margin: 0 3px 17px;
    }

    .section-heading span {
      flex-shrink: 0;
      color: var(--brown);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 2px;
    }

    .section-heading::after {
      height: 1px;
      flex: 1;
      background: #dcd5c8;
      content: "";
    }

    .links {
      display: grid;
      gap: 11px;
    }

    .link-card {
      position: relative;
      display: flex;
      min-height: 82px;
      align-items: center;
      gap: 14px;
      padding: 14px 15px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.95);
      border-radius: 3px 17px 3px 17px;
      background: linear-gradient(110deg, rgba(255,255,255,.94), rgba(255,254,250,.82));
      color: inherit;
      text-decoration: none;
      box-shadow: 0 5px 18px rgba(33,77,50,.035);
      backdrop-filter: blur(9px);
      animation: reveal .5s ease both;
      animation-delay: calc(var(--i) * 45ms);
      transition:
        transform .25s ease,
        border-color .25s ease,
        background .25s ease,
        box-shadow .25s ease;
    }

    .link-card::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 3px;
      background: var(--green);
      transform: scaleY(0);
      transform-origin: center;
      transition: transform .25s ease;
      content: "";
    }

    .link-card:hover {
      transform: translateY(-3px);
      border-color: rgba(47,107,69,.25);
      background: var(--paper);
      box-shadow: 0 12px 28px rgba(33,77,50,.085);
    }

    .link-card:hover::before {
      transform: scaleY(1);
    }

    .link-card:focus-visible {
      outline: 2px solid var(--green);
      outline-offset: 3px;
    }

    .link-icon {
      display: grid;
      width: 46px;
      height: 46px;
      flex: 0 0 46px;
      place-items: center;
      border: 1px solid #e8e5dc;
      border-radius: 3px 13px 3px 13px;
      background: linear-gradient(145deg, #f8f6ef, #edf1e9);
      color: var(--green);
      transition: .25s ease;
    }

    .link-card:hover .link-icon {
      border-color: var(--green);
      background: var(--green);
      color: white;
    }

    .link-copy {
      min-width: 0;
      flex: 1;
    }

    .link-copy strong {
      display: block;
      color: var(--dark);
      font-size: 13px;
      font-weight: 700;
      line-height: 1.5;
    }

    .link-copy small {
      display: block;
      margin-top: 4px;
      color: var(--muted);
      font-size: 10.5px;
      line-height: 1.55;
    }

    .arrow {
      display: grid;
      width: 29px;
      height: 29px;
      flex: 0 0 29px;
      place-items: center;
      border: 1px solid #eae5da;
      border-radius: 50%;
      color: #998a73;
      transition: transform .25s ease, color .25s ease, border-color .25s ease;
    }

    .link-card:hover .arrow {
      transform: translate(2px, -2px);
      border-color: #cbd9c9;
      color: var(--green);
    }

    /* FOOTER */

    .footer {
      padding-top: 38px;
      text-align: center;
    }

    .footer-line {
      width: 35px;
      height: 2px;
      margin: 0 auto 17px;
      border-radius: 3px;
      background: var(--brown);
    }

    .footer-brand {
      margin: 0;
      color: var(--green);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 2.5px;
    }

    .footer-tagline {
      margin: 9px 0 0;
      color: #858276;
      font-size: 10px;
    }

    .footer-copy {
      margin: 19px 0 0;
      color: #a19a8e;
      font-size: 9px;
    }

    @keyframes reveal {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 380px) {
      .page {
        width: min(100% - 30px, 480px);
        padding-top: 28px;
      }

      .profile {
        padding: 29px 17px 26px;
      }

      .brand-mark {
        width: 78px;
        height: 78px;
      }

      .link-card {
        gap: 11px;
        padding: 12px;
      }

      .link-copy strong {
        font-size: 12px;
      }

      .link-copy small {
        font-size: 10px;
      }
    }

    @media (hover: none) {
      .link-card:hover {
        transform: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    }
  </style>
</head>

<body>
  <main class="page">
    <header class="profile">
      <div class="brand-mark">
        <img
          src="${LOGO_URL}"
          alt="Logo Pajara Studio"
          width="192"
          height="192"
          fetchpriority="high"
        >
      </div>

      <p class="eyebrow">Creative Studio · Indonesia</p>
      <h1>Pajara Studio</h1>
      <p class="tagline">BERAKAR DI TANAH PASUNDAN.</p>
      <p class="intro">
        Satu tempat untuk menemukan karya, layanan,
        informasi, dan seluruh kanal resmi Pajara Studio.
      </p>
    </header>

    <section aria-label="Tautan resmi Pajara Studio">
      <div class="section-heading">
        <span>JELAJAHI PAJARA</span>
      </div>
      <div class="links">${cards}</div>
    </section>

    <footer class="footer">
      <div class="footer-line"></div>
      <p class="footer-brand">PAJARA STUDIO</p>
      <p class="footer-tagline">Desain yang punya arah.</p>
      <p class="footer-copy">© 2026 Pajara Studio. All rights reserved.</p>
    </footer>
  </main>

  <!-- PAJARA CUSTOMER CARE -->
  <script
    src="https://pajara-connect-widget.pages.dev/pajara-connect.js"
    defer
  ></script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "public, max-age=300"
      }
    });
  }
};
