import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import PublicLayout from "@/components/PublicLayout";
import SectionHeader from "@/components/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, ChevronRight, Tag } from "lucide-react";

function PostCard({ post, categories }: { post: { slug: string; title: string; excerpt?: string | null; publishedAt?: Date | null; categoryId?: number | null; tags?: string | null }; categories: { id: number; name: string }[] }) {
  const date = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }) : "";
  const category = categories.find((c) => c.id === post.categoryId);
  const tags: string[] = post.tags ? JSON.parse(post.tags) : [];
  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="card-hover group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm cursor-pointer h-full flex flex-col">
        <div className="h-44 flex items-center justify-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a4a5c 0%, #0f2744 100%)" }}>
          <span className="font-serif text-white/10 text-8xl font-bold select-none">
            {post.title.charAt(0)}
          </span>
          {category && (
            <div className="absolute top-4 left-4">
              <Badge className="text-xs font-medium border-0" style={{ backgroundColor: "rgba(184,151,90,0.85)", color: "white" }}>
                {category.name}
              </Badge>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-1">
          {date && (
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
              <Calendar className="w-3 h-3" />
              {date}
            </div>
          )}
          <h2 className="font-serif font-bold text-lg leading-snug mb-3 group-hover:text-[#1a4a5c] transition-colors" style={{ color: "#0f2744" }}>
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
          )}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-4">
              {tags.slice(0, 3).map((tag) => (
                <span key={tag} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "#e8f0f5", color: "#1a4a5c" }}>
                  <Tag className="w-2.5 h-2.5" />{tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold" style={{ color: "#b8975a" }}>
            Ler artigo <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  const { data: posts = [], isLoading } = trpc.blog.list.useQuery({ categoryId: selectedCategory });
  const { data: categories = [] } = trpc.blog.categories.useQuery();

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: "#d4b483" }}>Arquivo do boletim</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Todas as publicações</h1>
          <div className="h-0.5 w-12 rounded mx-auto mb-6" style={{ backgroundColor: "#b8975a" }} />
          <p className="text-white/60 max-w-xl mx-auto">
            Arquivo completo de curiosidades, notícias e reflexões. O feed principal fica no{" "}
            <Link href="/" className="underline underline-offset-2 hover:text-white/90">
              Boletim
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filtro de categorias */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              <button
                onClick={() => setSelectedCategory(undefined)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCategory ? "text-white" : "text-gray-600 bg-white border border-gray-200 hover:border-[#1a4a5c]"}`}
                style={!selectedCategory ? { backgroundColor: "#1a4a5c" } : {}}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat.id ? "text-white" : "text-gray-600 bg-white border border-gray-200 hover:border-[#1a4a5c]"}`}
                  style={selectedCategory === cat.id ? { backgroundColor: "#1a4a5c" } : {}}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />)}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">Nenhum artigo encontrado.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} categories={categories} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
