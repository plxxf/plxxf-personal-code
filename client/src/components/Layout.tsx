import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, Moon, Sun, Linkedin, Github, AtSign, Instagram, Mail, Rss, Languages } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [location] = useLocation();

  // Keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "zh" : "en");
  };

  const navItems = [
    { name: t.nav.blog, href: "/blog", hint: "" },
    { name: t.nav.links, href: "/links", hint: "" },
    { name: t.nav.books, href: "/books", hint: "" },
    { name: t.nav.projects, href: "/projects", hint: "" },
    { name: t.nav.photos, href: "/photos", hint: "" },
    { name: t.nav.weeks, href: "/weeks", hint: "" },
    { name: t.nav.now, href: "/now", hint: "" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "GitHub", href: "#", icon: Github },
    { name: "Threads", href: "#", icon: AtSign },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "Email", href: "mailto:contact@example.com", icon: Mail },
    { name: "RSS", href: "/rss", icon: Rss },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground flex flex-col">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className={`mr-6 flex items-center space-x-2 font-bold text-lg highlight-link px-1 ${location === "/" ? "nav-link-active" : ""}`}>
              Zhihan Liu
            </Link>
            <nav className="flex items-center space-x-4 text-sm font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors hover:text-foreground/80 text-foreground/60 highlight-link px-1 ${location.startsWith(item.href) ? "nav-link-active text-foreground" : ""}`}
                  title={item.hint}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
          
          {/* Mobile Menu Button would go here */}
          
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <Button
                variant="outline"
                className="relative h-8 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64 border-border/50 hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsSearchOpen(true)}
              >
                <span className="hidden lg:inline-flex">{t.nav.search}</span>
                <span className="inline-flex lg:hidden">{t.nav.search}</span>
                <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </Button>
            </div>
            
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="h-8 w-8 px-0"
                title={t.nav.toggleLang}
              >
                <Languages className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">{t.nav.toggleLang}</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="h-8 w-8 px-0"
                title={t.nav.toggleTheme}
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">{t.nav.toggleTheme}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer / Social Links */}
      <footer className="container max-w-5xl py-12 border-t border-border mt-auto">
        <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-start">
          {socialLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
              title={link.name}
            >
              <span className="sr-only">{link.name}</span>
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-between text-sm text-muted-foreground items-center sm:items-start">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="/privacy" className="hover:text-foreground highlight-link px-1">{t.footer.privacy}</a>
            <span className="text-border">•</span>
            <a href="/terms" className="hover:text-foreground highlight-link px-1">{t.footer.terms}</a>
          </div>
        </div>
      </footer>

      {/* Search Dialog */}
      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 gap-0 overflow-hidden">
          <div className="flex items-center border-b px-3" cmdk-input-wrapper="">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <input
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              placeholder={t.nav.search}
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            <p className="p-4 text-sm text-muted-foreground text-center">No results found.</p>
          </div>
          <div className="border-t p-2 text-xs text-muted-foreground flex justify-end px-4 py-2 bg-muted/50">
            <span className="flex items-center gap-1">
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">esc</kbd> to close
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
