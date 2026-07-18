import { ComponentType, useState } from "react";
import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import TerapiasLayout from "@/components/TerapiasLayout";
import { getCategoryById, getTherapyBySlug } from "@/data/terapiasCatalog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowRight,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Palette,
  Star,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Brain,
  Palette,
  Zap,
};

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-sm" style={{ color: "#0f2744" }}>
          {q}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 shrink-0" style={{ color: "#b8975a" }} />
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0" style={{ color: "#b8975a" }} />
        )}
      </button>
      {open && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function TerapiaDetalhe() {
  const params = useParams<{ slug: string }>();
  const catalogItem = getTherapyBySlug(params.slug);
  const category = catalogItem ? getCategoryById(catalogItem.categoryId) : undefined;

  const { data: therapy, isLoading } = trpc.therapies.bySlug.useQuery(
    { slug: params.slug ?? "" },
    {
      enabled: Boolean(params.slug && catalogItem),
      retry: false,
    }
  );

  const { data: relatedPosts = [], isLoading: loadingPosts } = trpc.blog.list.useQuery(
    { therapySlug: params.slug, limit: 6 },
    { enabled: Boolean(params.slug && catalogItem), retry: false }
  );

  if (!catalogItem) {
    return (
      <TerapiasLayout>
        <div className="py-20 text-center">
          <h1 className="font-serif text-3xl font-bold mb-4" style={{ color: "#0f2744" }}>
            Terapia não encontrada
          </h1>
          <p className="text-gray-500 mb-8">
            A terapia que você procura não existe ou não está disponível.
          </p>
          <Link href="/terapias">
            <Button style={{ backgroundColor: "#1a4a5c", color: "white" }}>
              Ver todas as terapias
            </Button>
          </Link>
        </div>
      </TerapiasLayout>
    );
  }

  const name = therapy?.name ?? catalogItem.name;
  const tagline = therapy?.tagline ?? catalogItem.tagline;
  const description = therapy?.description ?? catalogItem.description;
  const howItWorks = therapy?.howItWorks ?? catalogItem.howItWorks;
  const Icon =
    therapy?.iconName && ICON_MAP[therapy.iconName] ? ICON_MAP[therapy.iconName] : Star;

  const benefits: string[] = therapy?.benefits ? JSON.parse(therapy.benefits) : [];
  const indications: string[] = therapy?.indications ? JSON.parse(therapy.indications) : [];
  const faq: { q: string; a: string }[] = therapy?.faq ? JSON.parse(therapy.faq) : [];

  const hasRichContent = Boolean(
    description || howItWorks || benefits.length > 0 || indications.length > 0 || faq.length > 0
  );

  return (
    <TerapiasLayout
      hero={
        <section
          className="py-14 lg:py-16 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle at 80% 50%, #b8975a 0%, transparent 60%)",
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex items-start gap-5">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(184,151,90,0.15)",
                  border: "1px solid rgba(184,151,90,0.3)",
                }}
              >
                <Icon className="w-7 h-7" style={{ color: "#d4b483" }} />
              </div>
              <div>
                {category && (
                  <p
                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                    style={{ color: "#d4b483" }}
                  >
                    {category.name}
                  </p>
                )}
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                  {name}
                </h1>
                {tagline && <p className="text-white/70 text-base max-w-2xl">{tagline}</p>}
                {catalogItem.note && (
                  <p className="text-white/50 text-sm mt-2 italic">{catalogItem.note}</p>
                )}
              </div>
            </div>
          </div>
        </section>
      }
    >
      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-12">
            {hasRichContent ? (
              <>
                {description && (
                  <section>
                    <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                      O que é
                    </h2>
                    <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                    <p className="text-gray-600 leading-relaxed text-base whitespace-pre-line">
                      {description}
                    </p>
                  </section>
                )}

                {howItWorks && (
                  <section>
                    <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                      Como funciona
                    </h2>
                    <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                    <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">{howItWorks}</p>
                    </div>
                  </section>
                )}

                {benefits.length > 0 && (
                  <section>
                    <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                      Benefícios
                    </h2>
                    <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {benefits.map((b, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 bg-white rounded-xl p-4 border border-gray-100"
                        >
                          <CheckCircle2
                            className="w-5 h-5 shrink-0 mt-0.5"
                            style={{ color: "#4a7c6f" }}
                          />
                          <span className="text-sm text-gray-700">{b}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {indications.length > 0 && (
                  <section>
                    <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                      Indicações
                    </h2>
                    <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                    <div className="flex flex-wrap gap-2">
                      {indications.map((ind, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 rounded-full text-sm font-medium"
                          style={{ backgroundColor: "#e8f0f5", color: "#1a4a5c" }}
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {faq.length > 0 && (
                  <section>
                    <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                      Perguntas Frequentes
                    </h2>
                    <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                    <div className="space-y-3">
                      {faq.map((item, i) => (
                        <FAQItem key={i} q={item.q} a={item.a} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <section className="bg-white rounded-2xl border border-dashed border-gray-200 p-8 md:p-10">
                <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                  Explicação em breve
                </h2>
                <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />
                <p className="text-gray-600 leading-relaxed mb-4">
                  Esta página já existe para <strong>{name}</strong>. Adicione a explicação em{" "}
                  <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">
                    client/src/data/terapiasCatalog.ts
                  </code>{" "}
                  (campos <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">description</code>{" "}
                  e <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">howItWorks</code>) ou no
                  painel admin.
                </p>
              </section>
            )}

            {/* Notícias / curiosidades vinculadas a esta terapia */}
            <section>
              <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>
                Notícias e curiosidades
              </h2>
              <div className="h-0.5 w-10 rounded mb-5" style={{ backgroundColor: "#b8975a" }} />

              {loadingPosts ? (
                <div className="space-y-3">
                  <Skeleton className="h-20 w-full rounded-xl" />
                  <Skeleton className="h-20 w-full rounded-xl" />
                </div>
              ) : relatedPosts.length === 0 ? (
                <div className="bg-white rounded-xl border border-dashed border-gray-200 p-6">
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Ainda não há publicações vinculadas a esta terapia. Ao criar um post no boletim
                    (/admin/posts), escolha esta terapia no campo “Terapia relacionada”.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {relatedPosts.map((post) => {
                    const date = post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "";
                    return (
                      <Link key={post.slug} href={`/blog/${post.slug}`}>
                        <article className="card-hover group bg-white rounded-xl border border-gray-100 p-5 cursor-pointer shadow-sm">
                          {date && (
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
                              <Calendar className="w-3 h-3" />
                              {date}
                            </div>
                          )}
                          <h3
                            className="font-serif font-bold text-base group-hover:text-[#1a4a5c] transition-colors"
                            style={{ color: "#0f2744" }}
                          >
                            {post.title}
                          </h3>
                          {post.excerpt && (
                            <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">{post.excerpt}</p>
                          )}
                          <div
                            className="flex items-center gap-1 text-xs font-semibold mt-3"
                            style={{ color: "#b8975a" }}
                          >
                            Ler <ChevronRight className="w-3 h-3" />
                          </div>
                        </article>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          <div className="xl:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div
                className="rounded-2xl p-7 text-white"
                style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
              >
                <h3 className="font-serif text-xl font-bold mb-3">Agende sua sessão</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Dê o primeiro passo para sua transformação. Entre em contato e agende uma sessão
                  de {name}.
                </p>
                <Link href={`/agendar?terapia=${encodeURIComponent(catalogItem.slug)}`}>
                  <Button
                    className="w-full font-semibold mb-3"
                    style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}
                  >
                    Agendar Sessão
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </TerapiasLayout>
  );
}
