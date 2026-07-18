import { Link } from "wouter";
import { Leaf, Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";

const THERAPY_LINKS = [
  { label: "Hipnose Eriksoniana Avançada", href: "/terapias/hipnose-eriksoniana-avancada" },
  { label: "Cromoterapia e Cristaloterapia", href: "/terapias/cromoterapia-e-cristaloterapia" },
  { label: "Reiki Usui", href: "/terapias/reiki-usui" },
];

const QUICK_LINKS = [
  { label: "Boletim", href: "/" },
  { label: "Conheça o Moisés", href: "/sobre" },
  { label: "Agendar", href: "/agendar" },
  { label: "Contato", href: "/contato" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0a1e36" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)" }}>
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-serif font-bold text-lg text-white">Moisés</div>
                <div className="text-xs tracking-widest uppercase" style={{ color: "#b8975a", fontSize: "0.6rem" }}>
                  Terapias Integrativas
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Cuidado holístico para o equilíbrio do corpo, mente e espírito. Transformação através de terapias integrativas.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{ backgroundColor: "#1a4a5c" }}>
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{ backgroundColor: "#1a4a5c" }}>
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{ backgroundColor: "#1a4a5c" }}>
                <Youtube className="w-4 h-4 text-white" />
              </a>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{ backgroundColor: "#25d366" }}>
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Terapias */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Terapias</h4>
            <div className="h-0.5 w-8 mb-4 rounded" style={{ backgroundColor: "#b8975a" }} />
            <ul className="space-y-2">
              {THERAPY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 hover:text-[#b8975a] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/terapias" className="text-sm text-white/40 hover:text-white/60 transition-colors italic">
                  Ver todas as terapias →
                </Link>
              </li>
            </ul>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Links Rápidos</h4>
            <div className="h-0.5 w-8 mb-4 rounded" style={{ backgroundColor: "#b8975a" }} />
            <ul className="space-y-2">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 hover:text-[#b8975a] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Contato</h4>
            <div className="h-0.5 w-8 mb-4 rounded" style={{ backgroundColor: "#b8975a" }} />
            <div className="space-y-3 text-sm text-white/60">
              <p>📍 São Paulo, SP</p>
              <p>📞 (11) 99999-9999</p>
              <p>✉️ contato@terapiasmoises.com.br</p>
              <p>🕐 Seg–Sex: 8h às 20h</p>
            </div>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#25d366", color: "white" }}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Moisés Terapias Integrativas. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/30">
            As terapias integrativas são complementares e não substituem tratamentos médicos convencionais.
          </p>
        </div>
      </div>
    </footer>
  );
}
