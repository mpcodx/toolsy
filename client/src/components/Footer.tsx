import AdUnit from "@/components/AdUnit";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/cookie-consent";

const footerInfoLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;

const footerGuideLinks = [
  { label: "Developer & SEO Glossary", href: "/docs/glossary" },
  { label: "WebAssembly Benchmarks", href: "/docs/wasm-performance" },
  { label: "PDF Merger vs Adobe Acrobat", href: "/vs/adobe-acrobat-pdf-merger" },
  { label: "Video Cutter vs Handbrake", href: "/vs/handbrake-video-trimmer" },
  { label: "PDF Compressor vs Smallpdf", href: "/vs/smallpdf-pdf-compressor" },
  { label: "Thumbnail Maker vs Canva", href: "/vs/canva-thumbnail-maker" },
] as const;

const deferredFooterStyle = {
  contentVisibility: "auto",
  containIntrinsicSize: "1px 360px",
} as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerAdSlot = import.meta.env.VITE_ADSENSE_SLOT_FOOTER as
    | string
    | undefined;

  return (
    <footer
      className="border-t border-border bg-card mt-20"
      style={deferredFooterStyle}
    >
      <div className="container py-12">
        <AdUnit slot={footerAdSlot} format="horizontal" className="mt-0 mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-foreground mb-2">
              Toolsy
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free online utilities for PDFs, video, images, developers, and
              creators—built for speed, clarity, and browser-first privacy.
            </p>
          </div>

          {/* Popular Utilities */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              Popular Utilities
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/tool/pdf-merger"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  PDF Merger
                </a>
              </li>
              <li>
                <a
                  href="/tool/video-clipper"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Video Clip Cutter
                </a>
              </li>
              <li>
                <a
                  href="/tool/image-sanitizer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Image Sanitizer & EXIF Cleaner
                </a>
              </li>
              <li>
                <a
                  href="/tool/code-to-image"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Code to Image
                </a>
              </li>
              <li>
                <a
                  href="/tool/json-formatter"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  JSON Formatter
                </a>
              </li>
            </ul>
          </div>

          {/* Creator & SEO Tools */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              Creator & SEO Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/tool/ai-meta-generator"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  AI Meta Generator
                </a>
              </li>
              <li>
                <a
                  href="/tool/keyword-clustering-tool"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Keyword Clustering Tool
                </a>
              </li>
              <li>
                <a
                  href="/tool/schema-markup-generator"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Schema Markup Generator
                </a>
              </li>
              <li>
                <a
                  href="/tool/regex-explainer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Regex Explainer
                </a>
              </li>
              <li>
                <a
                  href="/tool/shorts-script-generator"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Shorts Script Generator
                </a>
              </li>
            </ul>
          </div>

          {/* Guides & Comparisons */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              Guides & Comparisons
            </h4>
            <ul className="space-y-2">
              {footerGuideLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Toolsy by Rayon Web Solutions. All rights reserved.
            </p>
            <div className="flex flex-col items-center gap-3 text-center md:items-end md:text-right">
              <p className="text-sm text-muted-foreground">
                Browser-first web utilities designed for speed, accessibility,
                and privacy.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-end">
                {footerInfoLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() =>
                    window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))
                  }
                >
                  Cookie settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
