import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  getRouteEntries,
  getSchemas,
  getTools,
  SITE_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "./seo-data.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, "..", "dist", "public");
const INDEX_FILE = path.join(DIST_DIR, "index.html");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toHtmlFilePath(routePath) {
  if (routePath === "/") {
    return INDEX_FILE;
  }

  return path.join(DIST_DIR, `${routePath.slice(1)}.html`);
}

function buildManagedHead(entry) {
  const title = escapeHtml(entry.title);
  const description = escapeHtml(entry.description);
  const keywords = escapeHtml(entry.keywords.join(", "));
  const canonical = escapeHtml(entry.url);
  const image = escapeHtml(SITE_IMAGE);
  const schemas = JSON.stringify(getSchemas(entry));

  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${keywords}" />
    <meta name="robots" content="index, follow" />
    <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <link rel="canonical" href="${canonical}" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:url" content="${canonical}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json" data-seo-schema>${schemas}</script>`;
}

const STATIC_BODY_COPY = {
  "/about-us": {
    sections: [
      {
        heading: "Our Mission & Product Philosophy",
        paragraphs: [
          "Toolsy is developed and maintained by Rayon Web Solutions to remove everyday friction from document, media, developer, and content workflows. Every utility is free to use without forced account registration or watermarks.",
          "Whenever possible, Toolsy executes conversions locally in browser memory using modern Web APIs and WebAssembly, helping protect sensitive files and eliminate remote queue delays.",
        ],
      },
      {
        heading: "Editorial Standards & Ongoing Maintenance",
        paragraphs: [
          "Each tool page is accompanied by plain-language usage instructions, supported input and output specifications, and practical workflow tips.",
          "Our engineering team regularly tests browser compatibility, updates technical benchmarks, and expands documentation across our Developer & SEO Glossary and comparison guides.",
        ],
      },
    ],
  },
  "/privacy-policy": {
    sections: [
      {
        heading: "Browser-First Processing & Data Handling",
        paragraphs: [
          "Many Toolsy utilities run completely inside your browser, meaning your images, text, code snippets, and local videos never leave your device. For server-assisted workflows, inputs are processed transiently to complete your request.",
          "Toolsy uses essential storage for app preferences and cookie consent choices, and activates optional analytics only after user permission.",
        ],
      },
      {
        heading: "Google AdSense & Advertising Cookies",
        paragraphs: [
          "Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites on the internet.",
          "Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or www.aboutads.info.",
        ],
      },
    ],
  },
  "/contact-us": {
    sections: [
      {
        heading: "Support, Feedback & Legal Inquiries",
        paragraphs: [
          "To report a bug, request a feature, or submit a privacy or rights inquiry, email Rayon Web Solutions directly at rayonwebsolutions@gmail.com. We respond within 24 to 48 business hours on weekdays.",
          "Please include the exact page URL, your browser and operating system, and reproduction steps so our team can investigate quickly.",
        ],
      },
    ],
  },
  "/terms-and-conditions": {
    sections: [
      {
        heading: "Acceptable Use & User Responsibility",
        paragraphs: [
          "Toolsy is provided for lawful personal, educational, and commercial utility workflows. You remain responsible for ensuring you have the right to process any files, text, or URLs you submit.",
          "All tools are provided on an as-is and as-available basis. Review exported files and generated drafts before using them in critical production or legal contexts.",
        ],
      },
    ],
  },
  "/docs/glossary": {
    sections: [
      {
        heading: "Core Web, Developer & Search Terminology",
        paragraphs: [
          "Explore concise, engineering-backed definitions for WebAssembly (WASM), Base64 encoding, JSON-LD structured data, cryptographic SHA-256 hashing, Regular Expressions, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).",
        ],
      },
    ],
  },
  "/docs/wasm-performance": {
    sections: [
      {
        heading: "Client-Side WebAssembly vs Cloud Processing",
        paragraphs: [
          "Traditional online utilities require uploading large PDFs or videos to remote servers before processing begins. By running WebAssembly and browser-native Canvas/MediaRecorder pipelines locally, Toolsy reduces total workflow latency from over 20 seconds to under 1 second for typical local tasks while keeping user files off external servers.",
        ],
      },
    ],
  },
};

function buildShellHeader() {
  return `      <header style="border-bottom:1px solid #e2e8f0;padding:16px 20px;background:#ffffff;">
        <div style="max-width:1120px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
          <a href="${SITE_URL}/" style="font-weight:700;font-size:1.25rem;color:#0f172a;text-decoration:none;">Toolsy</a>
          <nav aria-label="Main navigation" style="display:flex;flex-wrap:wrap;gap:16px;font-size:0.95rem;">
            <a href="${SITE_URL}/" style="color:#334155;text-decoration:none;">All Tools</a>
            <a href="${SITE_URL}/docs/wasm-performance" style="color:#334155;text-decoration:none;">Benchmarks</a>
            <a href="${SITE_URL}/docs/glossary" style="color:#334155;text-decoration:none;">Glossary</a>
            <a href="${SITE_URL}/about-us" style="color:#334155;text-decoration:none;">About Us</a>
            <a href="${SITE_URL}/contact-us" style="color:#334155;text-decoration:none;">Contact</a>
          </nav>
        </div>
      </header>`;
}

function buildShellFooter() {
  return `      <footer style="border-top:1px solid #e2e8f0;padding:28px 20px;margin-top:48px;background:#f8fafc;">
        <div style="max-width:1120px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;font-size:0.875rem;color:#475569;">
          <p style="margin:0;">Toolsy by Rayon Web Solutions — Free browser-first online utilities.</p>
          <div style="display:flex;flex-wrap:wrap;gap:16px;">
            <a href="${SITE_URL}/privacy-policy" style="color:#475569;">Privacy Policy</a>
            <a href="${SITE_URL}/about-us" style="color:#475569;">About Us</a>
            <a href="${SITE_URL}/contact-us" style="color:#475569;">Contact Us</a>
            <a href="${SITE_URL}/terms-and-conditions" style="color:#475569;">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>`;
}

function buildStaticRootContent(entry, allTools) {
  const pageTitle = escapeHtml(entry.title.replace(/\s+\|\s+Toolsy$/, ""));
  const description = escapeHtml(entry.description);

  let mainBody = "";

  if (entry.path === "/") {
    const featured = allTools.filter(tool => tool.featured).slice(0, 12);
    const toolLinks = featured
      .map(
        tool =>
          `          <li><a href="${SITE_URL}/tool/${escapeHtml(tool.id)}">${escapeHtml(tool.name)}</a> — ${escapeHtml(tool.description)}</li>`
      )
      .join("\n");

    mainBody = `        <section style="margin-bottom:32px;">
          <h1 style="margin:0 0 12px;font-size:2.25rem;line-height:1.2;color:#0f172a;">${pageTitle}</h1>
          <p style="margin:0 0 16px;font-size:1.1rem;color:#334155;">${description}</p>
          <p style="margin:0;color:#475569;">Toolsy offers ${allTools.length} browser-first utilities across PDF, document, image, video, developer, SEO, and creator workflows with zero forced registration.</p>
        </section>
        <section style="margin-bottom:32px;">
          <h2 style="font-size:1.4rem;color:#0f172a;">Popular Utilities</h2>
          <ul style="line-height:1.8;padding-left:20px;">
${toolLinks}
          </ul>
        </section>
        <section>
          <h2 style="font-size:1.4rem;color:#0f172a;">Documentation &amp; Guides</h2>
          <ul style="line-height:1.8;padding-left:20px;">
            <li><a href="${SITE_URL}/docs/wasm-performance">WebAssembly Performance &amp; Privacy Benchmarks</a></li>
            <li><a href="${SITE_URL}/docs/glossary">Developer &amp; SEO Glossary</a></li>
            <li><a href="${SITE_URL}/vs/adobe-acrobat-pdf-merger">Toolsy PDF Merger vs Adobe Acrobat</a></li>
            <li><a href="${SITE_URL}/vs/handbrake-video-trimmer">Toolsy Video Cutter vs Handbrake</a></li>
          </ul>
        </section>`;
  } else if (entry.tool) {
    const related = allTools
      .filter(t => t.category === entry.tool.category && t.id !== entry.tool.id)
      .slice(0, 4);
    const relatedList = related
      .map(
        t =>
          `            <li><a href="${SITE_URL}/tool/${escapeHtml(t.id)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.description)}</li>`
      )
      .join("\n");

    mainBody = `        <article>
          <p style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.12em;color:#0891b2;margin:0 0 8px;">${escapeHtml(entry.tool.category)} Tool</p>
          <h1 style="margin:0 0 12px;font-size:2rem;line-height:1.2;color:#0f172a;">${escapeHtml(entry.tool.name)}</h1>
          <p style="margin:0 0 20px;font-size:1.05rem;color:#334155;">${description}</p>
          <h2 style="font-size:1.3rem;color:#0f172a;">How It Works</h2>
          <p style="color:#475569;">Open ${escapeHtml(entry.tool.name)} in any modern browser, provide your input or local file, adjust any available options, and export your result immediately with no signup or watermark.</p>
          <h2 style="font-size:1.3rem;color:#0f172a;margin-top:24px;">Privacy &amp; Browser Execution</h2>
          <p style="color:#475569;">Toolsy prioritizes client-side browser processing wherever possible so your files and drafts remain on your device during conversion and formatting.</p>
${
  related.length > 0
    ? `          <h2 style="font-size:1.3rem;color:#0f172a;margin-top:24px;">Related ${escapeHtml(entry.tool.category)} Tools</h2>
          <ul style="line-height:1.8;padding-left:20px;">
${relatedList}
          </ul>`
    : ""
}
        </article>`;
  } else {
    const customSections = STATIC_BODY_COPY[entry.path]?.sections ?? [];
    const sectionsHtml = customSections
      .map(
        section => `          <section style="margin-top:24px;">
            <h2 style="font-size:1.3rem;color:#0f172a;">${escapeHtml(section.heading)}</h2>
${section.paragraphs.map(p => `            <p style="color:#475569;">${escapeHtml(p)}</p>`).join("\n")}
          </section>`
      )
      .join("\n");

    mainBody = `        <article>
          <h1 style="margin:0 0 12px;font-size:2rem;line-height:1.2;color:#0f172a;">${pageTitle}</h1>
          <p style="margin:0 0 16px;font-size:1.05rem;color:#334155;">${description}</p>
${sectionsHtml}
        </article>`;
  }

  return `<div id="root">
      <div style="min-height:100vh;display:flex;flex-direction:column;font-family:system-ui,-apple-system,sans-serif;line-height:1.65;color:#0f172a;background:#ffffff;">
${buildShellHeader()}
        <main style="flex:1;max-width:960px;width:100%;margin:0 auto;padding:36px 20px;">
${mainBody}
        </main>
${buildShellFooter()}
      </div>
    </div>`;
}

function getFallbackLinks(entry) {
  if (entry.path === "/") {
    return [
      { href: `${SITE_URL}/tool/pdf-merger`, label: "PDF Merger" },
      { href: `${SITE_URL}/tool/video-clipper`, label: "Video Clip Cutter" },
      { href: `${SITE_URL}/docs/wasm-performance`, label: "WASM Benchmarks" },
      { href: `${SITE_URL}/docs/glossary`, label: "Developer & SEO Glossary" },
      { href: `${SITE_URL}/about-us`, label: "About Us" },
      { href: `${SITE_URL}/privacy-policy`, label: "Privacy Policy" },
    ];
  }

  if (entry.tool) {
    return [
      { href: entry.url, label: entry.tool.name },
      { href: `${SITE_URL}/`, label: "Browse all tools" },
      { href: `${SITE_URL}/docs/glossary`, label: "Glossary" },
      { href: `${SITE_URL}/privacy-policy`, label: "Privacy Policy" },
    ];
  }

  return [
    { href: `${SITE_URL}/`, label: "Home" },
    { href: `${SITE_URL}/about-us`, label: "About Us" },
    { href: `${SITE_URL}/privacy-policy`, label: "Privacy Policy" },
    { href: `${SITE_URL}/contact-us`, label: "Contact Us" },
  ];
}

function buildManagedFallback(entry) {
  const pageTitle = escapeHtml(entry.title.replace(/\s+\|\s+Toolsy$/, ""));
  const description = escapeHtml(entry.description);
  const links = getFallbackLinks(entry)
    .map(
      link =>
        `        <li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`
    )
    .join("\n");

  return `  <noscript data-seo-fallback>
    <section style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:Arial,sans-serif;line-height:1.6;color:#0f172a;">
      <h1 style="margin:0 0 12px;font-size:2rem;line-height:1.2;">${pageTitle}</h1>
      <p style="margin:0 0 16px;">${description}</p>
      <ul style="margin:0;padding-left:20px;">
${links}
      </ul>
    </section>
  </noscript>`;
}

function removeManagedHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, "")
    .replace(
      /<meta\s+(?:name|property)=["'](?:description|keywords|robots|googlebot|og:[^"']+|twitter:[^"']+)["'][^>]*>\s*/gi,
      ""
    )
    .replace(/<link\s+rel=["'](?:canonical|sitemap)["'][^>]*>\s*/gi, "")
    .replace(
      /<script\s+type=["']application\/ld\+json["']\s+data-seo-schema[\s\S]*?<\/script>\s*/gi,
      ""
    );
}

function removeManagedFallback(html) {
  return html.replace(
    /<noscript\s+data-seo-fallback[\s\S]*?<\/noscript>\s*/gi,
    ""
  );
}

function applyMetadata(html, entry, allTools) {
  const cleanHtml = removeManagedFallback(removeManagedHead(html));
  const managedHead = `\n${buildManagedHead(entry)}\n`;
  const managedFallback = `\n${buildManagedFallback(entry)}\n`;
  const staticRoot = buildStaticRootContent(entry, allTools);
  const htmlWithHead = cleanHtml.replace(/(\s*)<\/head>/i, `${managedHead}$1</head>`);
  const htmlWithRoot = htmlWithHead.replace(
    /<div\s+id=["']root["']\s*>[\s\S]*?<\/div>/i,
    staticRoot
  );

  return htmlWithRoot.replace(/(\s*)<\/body>/i, `${managedFallback}$1</body>`);
}

if (!existsSync(INDEX_FILE)) {
  throw new Error(
    "dist/public/index.html does not exist. Run the Vite build first."
  );
}

const template = readFileSync(INDEX_FILE, "utf8");
const routes = getRouteEntries();
const allTools = getTools();

for (const route of routes) {
  const filePath = toHtmlFilePath(route.path);
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, applyMetadata(template, route, allTools), "utf8");
}

console.log(`Prerendered route metadata and static HTML for ${routes.length} canonical URLs.`);
