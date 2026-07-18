import { useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import PublicLayout from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calendar, Tag, ArrowLeft, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Streamdown } from "streamdown";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const { data: post, isLoading, error } = trpc.blog.bySlug.useQuery({ slug: params.slug });
  const { data: categories = [] } = trpc.blog.categories.useQuery();

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="max-w-3xl mx-auto px-4 py-20 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </PublicLayout>
    );
  }

  if (error || !post) {
    return (
      <PublicLayout>
        <div className="max-w-3xl mx-auto px-4 py-32 text-center">
          <h1 className="font-serif text-3xl font-bold mb-4" style={{ color: "#0f2744" }}>Artigo não encontrado</h1>
          <p className="text-gray-500 mb-8">O artigo que você procura não existe ou foi removido.</p>
          <Link href="/blog"><Button style={{ backgroundColor: "#1a4a5c", color: "white" }}>Voltar ao Blog</Button></Link>
        </div>
      </PublicLayout>
    );
  }

  const date = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }) : "";
  const category = categories.find((c) => c.id === post.categoryId);
  const tags: string[] = post.tags ? JSON.parse(post.tags) : [];

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white/80 text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao Blog
          </Link>
          {category && (
            <div className="mb-4">
              <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                style={{ backgroundColor: "rgba(184,151,90,0.2)", color: "#d4b483" }}>
                {category.name}
              </span>
            </div>
          )}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-white/60 text-lg leading-relaxed mb-5">{post.excerpt}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
            {date && (
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{date}</span>
            )}
            <span>Por Moisés</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2">
            <div className="prose-portal">
              {post.content ? (
                <Streamdown>{post.content}</Streamdown>
              ) : (
                <p className="text-gray-500">Conteúdo não disponível.</p>
              )}
            </div>

            {tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-medium"
                      style={{ backgroundColor: "#e8f0f5", color: "#1a4a5c" }}>
                      <Tag className="w-3 h-3" />{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl p-6 text-white"
                style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}>
                <h3 className="font-serif font-bold mb-3">Agende uma sessão</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  Interessado em terapias integrativas? Entre em contato com Moisés.
                </p>
                <Link href="/contato">
                  <Button className="w-full text-sm font-semibold" style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}>
                    Falar com Moisés
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-serif font-bold mb-3 text-sm" style={{ color: "#0f2744" }}>Explore as Terapias</h4>
                <Link href="/terapias" className="text-sm text-[#1a4a5c] hover:underline flex items-center gap-1">
                  Ver todas as terapias <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PublicLayout>
  );
}
