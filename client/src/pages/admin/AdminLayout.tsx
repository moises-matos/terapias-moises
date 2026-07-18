import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { Button } from "@/components/ui/button";
import { Leaf, LayoutDashboard, FileText, Stethoscope, MessageSquare, LogOut, ChevronRight } from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: FileText, label: "Posts do Blog", href: "/admin/posts" },
  { icon: Stethoscope, label: "Terapias", href: "/admin/terapias" },
  { icon: MessageSquare, label: "Mensagens", href: "/admin/mensagens" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [location] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0f2744" }}>
        <div className="text-white/60 text-sm">Carregando...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0f2744" }}>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center max-w-sm w-full mx-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)", border: "1px solid rgba(184,151,90,0.3)" }}>
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-white mb-2">Painel Administrativo</h1>
          <p className="text-white/50 text-sm mb-8">Acesso restrito. Faça login para continuar.</p>
          <Button onClick={() => startLogin()} className="w-full font-semibold"
            style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}>
            Entrar com Manus
          </Button>
        </div>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0f2744" }}>
        <div className="text-center">
          <h1 className="font-serif text-2xl font-bold text-white mb-3">Acesso Negado</h1>
          <p className="text-white/50 text-sm mb-6">Você não tem permissão para acessar esta área.</p>
          <Link href="/"><Button variant="outline" className="border-white/20 text-white">Voltar ao site</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#f8f9fb" }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col" style={{ backgroundColor: "#0f2744" }}>
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5" style={{ color: "#b8975a" }} />
            <div>
              <div className="font-serif font-bold text-white text-sm">Moisés Admin</div>
              <div className="text-xs text-white/40">Painel de Controle</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map((item) => {
            const active = item.href === "/admin" ? location === "/admin" : location.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${active ? "text-white" : "text-white/50 hover:text-white/80 hover:bg-white/5"}`}
                  style={active ? { backgroundColor: "#1a4a5c" } : {}}>
                  <item.icon className="w-4 h-4" />
                  {item.label}
                  {active && <ChevronRight className="w-3 h-3 ml-auto" />}
                </div>
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-4 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-white/40 hover:text-white/60 transition-colors mb-2">
            ← Ver o site
          </Link>
          <button onClick={() => logout()} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors w-full">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
