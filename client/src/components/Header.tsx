import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { THERAPIES_CATALOG } from "@/data/terapiasCatalog";

const NAV_LINKS = [
  { label: "Boletim", href: "/" },
  { label: "Conheça o Moisés", href: "/sobre" },
  { label: "Terapias", href: "/terapias" },
  { label: "Contato", href: "/contato" },
];

type HeaderProps = {
  /** True when the page has a dark hero under a transparent header */
  transparent?: boolean;
};

export default function Header({ transparent = false }: HeaderProps) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  // White nav text only over dark heroes; otherwise dark text for readability
  const lightNav = transparent && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !transparent
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)" }}
            >
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className="font-serif font-bold text-lg"
                style={{ color: lightNav ? "#ffffff" : "#0f2744" }}
              >
                Moisés
              </span>
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: "#b8975a", fontSize: "0.6rem" }}
              >
                Terapias Integrativas
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.label === "Terapias" ? (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 flex items-center gap-1 ${
                      isActive(link.href)
                        ? "text-white"
                        : lightNav
                          ? "text-white/90 hover:text-white"
                          : "text-gray-700 hover:text-[#1a4a5c]"
                    }`}
                    style={isActive(link.href) ? { backgroundColor: "#1a4a5c" } : {}}
                  >
                    {link.label}
                  </Link>
                  <div className="absolute top-full left-0 mt-1 w-72 max-h-80 overflow-y-auto bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link
                      href="/terapias"
                      className="block px-4 py-3 text-sm font-semibold text-[#1a4a5c] hover:bg-slate-50 border-b border-gray-100 sticky top-0 bg-white"
                    >
                      Ver todas as terapias
                    </Link>
                    {THERAPIES_CATALOG.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/terapias/${t.slug}`}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-slate-50 hover:text-[#1a4a5c] last:rounded-b-lg transition-colors"
                      >
                        {t.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-white"
                      : lightNav
                        ? "text-white/90 hover:text-white"
                        : "text-gray-700 hover:text-[#1a4a5c]"
                  }`}
                  style={isActive(link.href) ? { backgroundColor: "#1a4a5c" } : {}}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link href="/agendar">
              <Button
                size="sm"
                className="ml-3 text-sm font-semibold"
                style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}
              >
                Agendar Sessão
              </Button>
            </Link>
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className={`lg:hidden p-2 rounded-md ${lightNav ? "text-white" : "text-gray-700"}`}
                aria-label="Abrir menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0" style={{ backgroundColor: "#0f2744" }}>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-[#b8975a]" />
                    <span className="font-serif font-bold text-white text-lg">Moisés</span>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-white/60 hover:text-white"
                    aria-label="Fechar menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col px-4 py-6 gap-1 flex-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive(link.href)
                          ? "text-white"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                      style={isActive(link.href) ? { backgroundColor: "#1a4a5c" } : {}}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-2 ml-4 max-h-48 overflow-y-auto flex flex-col gap-1">
                    {THERAPIES_CATALOG.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/terapias/${t.slug}`}
                        onClick={() => setOpen(false)}
                        className="px-4 py-2 text-xs text-white/50 hover:text-white/80 transition-colors"
                      >
                        → {t.name}
                      </Link>
                    ))}
                  </div>
                </nav>
                <div className="px-4 pb-6">
                  <Link href="/agendar" onClick={() => setOpen(false)}>
                    <Button className="w-full font-semibold" style={{ backgroundColor: "#b8975a", color: "white" }}>
                      Agendar Sessão
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
