import PublicLayout from "@/components/PublicLayout";
import SectionHeader from "@/components/SectionHeader";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, BookOpen, Heart, Target } from "lucide-react";

const FORMACAO = [
  { ano: "2012", titulo: "Formação em Hipnose Clínica", instituicao: "Instituto Brasileiro de Hipnose Clínica" },
  { ano: "2014", titulo: "Certificação em Reiki Usui — Nível Mestre", instituicao: "Federação Brasileira de Reiki" },
  { ano: "2016", titulo: "Especialização em Cromoterapia", instituicao: "Centro de Terapias Holísticas" },
  { ano: "2018", titulo: "Pós-Graduação em Terapias Integrativas", instituicao: "Faculdade de Saúde Integrativa" },
  { ano: "2020", titulo: "Formação em Hipnose Ericksoniana", instituicao: "Instituto Milton Erickson Brasil" },
];

const VALORES = [
  { icon: Heart, titulo: "Cuidado Genuíno", desc: "Cada pessoa é única. Moisés dedica atenção integral a cada cliente, respeitando seu tempo e processo." },
  { icon: Target, titulo: "Resultados Reais", desc: "Abordagem focada em objetivos concretos, com técnicas comprovadas e adaptadas às necessidades individuais." },
  { icon: BookOpen, titulo: "Formação Contínua", desc: "Atualização constante nas mais avançadas técnicas terapêuticas nacionais e internacionais." },
  { icon: Award, titulo: "Ética Profissional", desc: "Sigilo absoluto, respeito e conduta ética em todas as interações terapêuticas." },
];

export default function Sobre() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: "#d4b483" }}>
                Conheça o Terapeuta
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Moisés
              </h1>
              <div className="h-0.5 w-12 rounded mb-6" style={{ backgroundColor: "#b8975a" }} />
              <p className="text-white/70 text-lg leading-relaxed mb-4">
                Terapeuta integrativo com mais de 10 anos de experiência, especializado em Hipnose Clínica, Cromoterapia e Reiki.
              </p>
              <p className="text-white/60 leading-relaxed">
                Moisés acredita que a cura verdadeira emerge do alinhamento entre corpo, mente e espírito. Sua abordagem combina rigor técnico com sensibilidade humana, criando um espaço seguro para transformações profundas.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center font-serif font-bold text-8xl text-white/20"
                  style={{ background: "linear-gradient(135deg, rgba(184,151,90,0.2), rgba(26,74,92,0.4))", border: "2px solid rgba(184,151,90,0.3)" }}>
                  M
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-5 py-3 shadow-xl">
                  <div className="font-serif font-bold text-2xl" style={{ color: "#1a4a5c" }}>10+</div>
                  <div className="text-xs text-gray-500">anos de experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biografia */}
      <section className="py-20" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionHeader eyebrow="Biografia" title="Uma jornada de transformação" />
              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  Moisés iniciou sua jornada nas terapias integrativas movido por uma busca pessoal de autoconhecimento e cura. Após vivenciar os benefícios transformadores das práticas holísticas em sua própria vida, sentiu o chamado de compartilhar esse conhecimento com outras pessoas.
                </p>
                <p>
                  Com formação sólida em Hipnose Clínica, Reiki e Cromoterapia, Moisés construiu ao longo de mais de uma década uma prática terapêutica baseada na escuta ativa, no respeito à individualidade de cada cliente e na integração de diferentes abordagens para resultados mais profundos e duradouros.
                </p>
                <p>
                  Seu trabalho já impactou a vida de centenas de pessoas que buscavam superar limitações, aliviar sofrimentos emocionais e físicos, e reconectar-se com seu potencial interior. Cada sessão é conduzida com ética, sigilo e dedicação plena ao bem-estar do cliente.
                </p>
                <p>
                  Além da prática clínica, Moisés atua como educador, compartilhando conhecimentos sobre terapias integrativas em workshops, palestras e conteúdos digitais, contribuindo para a difusão de uma visão mais holística da saúde.
                </p>
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Missão" title="Propósito" />
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                <p className="font-serif text-lg italic leading-relaxed" style={{ color: "#1a4a5c" }}>
                  "Minha missão é criar um espaço seguro onde cada pessoa possa se reconectar com sua essência, superar limitações e florescer em sua plenitude."
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-serif font-bold mb-3" style={{ color: "#0f2744" }}>Atendimento</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><span style={{ color: "#b8975a" }}>✓</span> Presencial em São Paulo, SP</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#b8975a" }}>✓</span> Atendimento online disponível</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#b8975a" }}>✓</span> Sessões individuais e em grupo</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#b8975a" }}>✓</span> Seg–Sex: 8h às 20h</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Qualificações" title="Formação & Certificações" />
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ backgroundColor: "#e8f0f5" }} />
            <div className="space-y-6">
              {FORMACAO.map((item, i) => (
                <div key={i} className="flex gap-6 relative">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)" }}>
                    {item.ano.slice(2)}
                  </div>
                  <div className="bg-white border border-gray-100 rounded-xl p-5 flex-1 shadow-sm">
                    <div className="text-xs font-semibold mb-1" style={{ color: "#b8975a" }}>{item.ano}</div>
                    <div className="font-serif font-bold text-base mb-1" style={{ color: "#0f2744" }}>{item.titulo}</div>
                    <div className="text-sm text-gray-500">{item.instituicao}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Princípios" title="Valores que guiam meu trabalho" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALORES.map((v) => (
              <div key={v.titulo} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "#e8f0f5" }}>
                  <v.icon className="w-6 h-6" style={{ color: "#1a4a5c" }} />
                </div>
                <h3 className="font-serif font-bold mb-2 text-base" style={{ color: "#0f2744" }}>{v.titulo}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4" style={{ color: "#0f2744" }}>
            Pronto para começar sua jornada?
          </h2>
          <p className="text-gray-500 mb-8">
            Agende uma sessão e descubra como as terapias integrativas podem transformar sua vida.
          </p>
          <Link href="/contato">
            <Button size="lg" className="font-semibold px-8" style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}>
              Agendar Sessão
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
