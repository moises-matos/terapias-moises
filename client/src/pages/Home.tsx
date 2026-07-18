import { Link } from "wouter";
import { ArrowRight, Calendar, ChevronRight, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/PublicLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";

function formatDate(value?: Date | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function Home() {
  const { data: posts = [], isLoading } = trpc.blog.list.useQuery({ limit: 12 });

  return (
    <PublicLayout transparentHeader>
      {/* Intro curta da marca */}
      <section
        className="relative pt-28 pb-12 lg:pt-32 lg:pb-14"
        style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
            style={{ color: "#d4b483" }}
          >
            Boletim
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
            Moisés · Terapias Integrativas
          </h1>
          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Curiosidades, notícias e reflexões sobre bem-estar, hipnose, reiki e outras práticas
            integrativas.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/terapias">
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Explorar terapias
              </Button>
            </Link>
            <Link href="/agendar">
              <Button
                className="font-semibold"
                style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}
              >
                Agendar sessão
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feed do boletim */}
      <section className="py-12 lg:py-16" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-2xl font-bold" style={{ color: "#0f2744" }}>
                Publicações recentes
              </h2>
              <p className="text-sm text-gray-500 mt-1">Notícias e curiosidades do portal</p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold whitespace-nowrap hover:underline"
              style={{ color: "#1a4a5c" }}
            >
              Ver todas
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-28 w-full rounded-2xl" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 px-6 py-14 text-center">
              <Newspaper className="w-10 h-10 mx-auto mb-4 text-gray-300" />
              <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "#0f2744" }}>
                Em breve, curiosidades e notícias
              </h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                As publicações do boletim aparecerão aqui. Para começar, crie posts em{" "}
                <span className="font-medium" style={{ color: "#1a4a5c" }}>
                  /admin/posts
                </span>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => {
                const date = formatDate(post.publishedAt);
                return (
                  <Link key={post.slug} href={`/blog/${post.slug}`}>
                    <article className="card-hover group bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 cursor-pointer">
                      {date && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
                          <Calendar className="w-3 h-3" />
                          {date}
                        </div>
                      )}
                      <h3
                        className="font-serif font-bold text-lg leading-snug mb-2 group-hover:text-[#1a4a5c] transition-colors"
                        style={{ color: "#0f2744" }}
                      >
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">
                          {post.excerpt}
                        </p>
                      )}
                      <div
                        className="flex items-center gap-1 text-xs font-semibold"
                        style={{ color: "#b8975a" }}
                      >
                        Ler publicação <ChevronRight className="w-3 h-3" />
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Atalho terapias */}
      <section className="pb-16" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-2xl p-7 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
            style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
          >
            <div>
              <h2 className="font-serif text-xl font-bold text-white mb-1">Explorar terapias</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Conheça as abordagens integrativas disponíveis no portal.
              </p>
            </div>
            <Link href="/terapias">
              <Button
                className="font-semibold whitespace-nowrap"
                style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}
              >
                Ver terapias
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
