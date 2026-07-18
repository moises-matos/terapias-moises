import { Link, useLocation } from "wouter";
import { getCatalogGrouped } from "@/data/terapiasCatalog";

type TerapiasSidebarProps = {
  onNavigate?: () => void;
};

export default function TerapiasSidebar({ onNavigate }: TerapiasSidebarProps) {
  const [location] = useLocation();
  const grouped = getCatalogGrouped();
  const activeSlug = location.startsWith("/terapias/")
    ? location.slice("/terapias/".length).split("?")[0]
    : null;

  return (
    <nav aria-label="Navegação de terapias" className="space-y-6">
      <div>
        <Link
          href="/terapias"
          onClick={onNavigate}
          className={`block text-sm font-semibold mb-1 transition-colors ${
            location === "/terapias" ? "text-[#0f2744]" : "text-gray-500 hover:text-[#1a4a5c]"
          }`}
        >
          Todas as terapias
        </Link>
      </div>

      {grouped.map(({ category, therapies }) => (
        <div key={category.id}>
          <h3
            className="text-[11px] font-semibold tracking-[0.12em] uppercase mb-2"
            style={{ color: "#b8975a" }}
          >
            {category.name}
          </h3>
          <ul className="space-y-0.5">
            {therapies.map((therapy) => {
              const active = activeSlug === therapy.slug;
              return (
                <li key={therapy.slug}>
                  <Link
                    href={`/terapias/${therapy.slug}`}
                    onClick={onNavigate}
                    className={`block rounded-lg px-2.5 py-1.5 text-sm leading-snug transition-colors ${
                      active
                        ? "font-semibold text-white"
                        : "text-gray-600 hover:bg-white hover:text-[#1a4a5c]"
                    }`}
                    style={active ? { backgroundColor: "#1a4a5c" } : undefined}
                  >
                    {therapy.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
