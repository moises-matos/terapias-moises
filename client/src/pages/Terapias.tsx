import TerapiasLayout from "@/components/TerapiasLayout";
import SectionHeader from "@/components/SectionHeader";
import { getCatalogGrouped } from "@/data/terapiasCatalog";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Terapias() {
  const grouped = getCatalogGrouped();

  return (
    <TerapiasLayout
      hero={
        <section
          className="py-16 lg:py-20 relative"
          style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ color: "#d4b483" }}
            >
              Especialidades
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Terapias Integrativas
            </h1>
            <div className="h-0.5 w-12 rounded mx-auto mb-6" style={{ backgroundColor: "#b8975a" }} />
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Cada modalidade terapêutica é uma porta para o autoconhecimento e a cura. Use o menu à
              esquerda para explorar cada abordagem.
            </p>
          </div>
        </section>
      }
    >
      <div className="space-y-12">
        {grouped.map(({ category, therapies }) => (
          <section key={category.id}>
            <h2 className="font-serif text-2xl font-bold mb-2" style={{ color: "#0f2744" }}>
              {category.name}
            </h2>
            <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {therapies.map((therapy) => (
                <Link key={therapy.slug} href={`/terapias/${therapy.slug}`}>
                  <div className="card-hover group bg-white rounded-xl border border-gray-100 p-5 cursor-pointer h-full shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-base leading-snug" style={{ color: "#0f2744" }}>
                          {therapy.name}
                        </h3>
                        {therapy.tagline && (
                          <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">{therapy.tagline}</p>
                        )}
                        {therapy.note && (
                          <p className="text-xs mt-2 italic" style={{ color: "#b8975a" }}>
                            {therapy.note}
                          </p>
                        )}
                      </div>
                      <ArrowRight
                        className="w-4 h-4 flex-shrink-0 mt-1 text-gray-300 group-hover:translate-x-0.5 transition-transform"
                        style={{ color: "#1a4a5c" }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="bg-white rounded-2xl border border-gray-100 p-8">
          <SectionHeader
            eyebrow="Abordagem"
            title="Terapia Integrativa: o que é?"
            subtitle="A terapia integrativa combina diferentes abordagens terapêuticas para tratar o ser humano em sua totalidade — corpo, mente e espírito."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                titulo: "Visão Holística",
                desc: "O ser humano é tratado em sua totalidade, considerando aspectos físicos, emocionais, mentais e espirituais.",
              },
              {
                titulo: "Personalização",
                desc: "Cada protocolo é desenvolvido de acordo com as necessidades únicas de cada pessoa.",
              },
              {
                titulo: "Complementaridade",
                desc: "As terapias integrativas complementam os tratamentos médicos convencionais, potencializando os resultados.",
              },
            ].map((item) => (
              <div key={item.titulo} className="p-5 rounded-xl border border-gray-100 bg-gray-50">
                <h3 className="font-serif font-bold mb-2" style={{ color: "#0f2744" }}>
                  {item.titulo}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </TerapiasLayout>
  );
}
