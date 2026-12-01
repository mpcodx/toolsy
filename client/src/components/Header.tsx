import { Search, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useTheme } from "@/contexts/ThemeContext";
import { searchTools } from "@/lib/tools";
import { getToolIcon } from "@/lib/tool-icons";

const navLinks = [
  { label: "All Tools", href: "/#tools-grid" },
  { label: "Benchmarks", href: "/docs/wasm-performance" },
  { label: "Glossary", href: "/docs/glossary" },
  { label: "About", href: "/about-us" },
] as const;

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const suggestions = searchQuery.trim() ? searchTools(searchQuery).slice(0, 5) : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    if (href === "/#tools-grid") {
      setLocation("/");
      window.setTimeout(() => {
        document.getElementById("tools-grid")?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }

    setLocation(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-3 text-left"
          onClick={(e) => navigate(e, "/")}
          aria-label="Go to home page"
        >
          <img
            src="/logo.svg"
            alt="Toolsy logo"
            className="h-10 w-10 shrink-0"
            decoding="async"
          />
          <div className="hidden sm:flex flex-col">
            <span className="text-lg font-display font-bold text-foreground">Toolsy</span>
            <p className="text-xs text-muted-foreground">Online utility & creator suite</p>
          </div>
        </a>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-sm relative">
          <div className="relative w-full z-30">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search tools (e.g. PDF merger, JSON formatter)..."
              className="pl-10 pr-4 py-2 bg-secondary/50 border-secondary focus:border-accent focus:ring-1 focus:ring-accent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {/* Instant Search Suggestions Dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-card/95 backdrop-blur-md shadow-lg overflow-hidden divide-y divide-border/60">
                {suggestions.map((tool) => {
                  const IconComp = getToolIcon(tool.icon);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => {
                        setLocation(`/tool/${tool.id}`);
                        setSearchQuery("");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-accent/10 transition-colors duration-200 group"
                    >
                      <div className={`p-1.5 rounded bg-gradient-to-br ${tool.color} text-white shrink-0`}>
                        <IconComp className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate group-hover:text-accent transition-colors">
                          {tool.name}
                        </p>
                      </div>
                      <span className="text-[8px] uppercase font-bold text-muted-foreground bg-secondary px-1.5 py-0.5 rounded shrink-0">
                        {tool.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </form>

        {/* Primary Navigation & Theme Toggle */}
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => navigate(e, link.href)}
              className="hidden md:inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          {toggleTheme && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground rounded-full h-10 w-10 relative overflow-hidden group"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
            >
              <div className="relative h-5 w-5">
                <Sun className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${theme === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100 text-amber-500"}`} />
                <Moon className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${theme === "dark" ? "rotate-0 scale-100 opacity-100 text-sky-400" : "-rotate-90 scale-0 opacity-0"}`} />
              </div>
            </Button>
          )}
          <a
            href="/contact-us"
            onClick={(e) => navigate(e, "/contact-us")}
            className="hidden sm:inline-flex items-center rounded-md border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
