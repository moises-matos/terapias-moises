import { useState } from "react";
import AdminLayout from "./AdminLayout";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { THERAPIES_CATALOG } from "@/data/terapiasCatalog";

const postSchema = z.object({
  title: z.string().min(1, "Título obrigatório"),
  slug: z.string().min(1, "Slug obrigatório").regex(/^[a-z0-9-]+$/, "Apenas letras minúsculas, números e hífens"),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  tags: z.string().optional(),
  therapySlug: z.string().optional(),
  published: z.boolean().optional(),
});
type PostForm = z.infer<typeof postSchema>;

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function AdminPosts() {
  const utils = trpc.useUtils();
  const { data: posts = [], isLoading } = trpc.admin.listPosts.useQuery();
  const [editing, setEditing] = useState<number | "new" | null>(null);

  const createPost = trpc.admin.createPost.useMutation({
    onSuccess: () => {
      utils.admin.listPosts.invalidate();
      setEditing(null);
      toast.success("Post criado!");
    },
    onError: () => toast.error("Erro ao criar post."),
  });
  const updatePost = trpc.admin.updatePost.useMutation({
    onSuccess: () => {
      utils.admin.listPosts.invalidate();
      setEditing(null);
      toast.success("Post atualizado!");
    },
    onError: () => toast.error("Erro ao atualizar post."),
  });
  const deletePost = trpc.admin.deletePost.useMutation({
    onSuccess: () => {
      utils.admin.listPosts.invalidate();
      toast.success("Post removido.");
    },
    onError: () => toast.error("Erro ao remover post."),
  });

  const editingPost =
    editing !== "new" && editing !== null ? posts.find((p) => p.id === editing) : null;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<PostForm>({
    resolver: zodResolver(postSchema),
    defaultValues: editingPost
      ? {
          title: editingPost.title,
          slug: editingPost.slug,
          excerpt: editingPost.excerpt ?? "",
          content: editingPost.content ?? "",
          tags: editingPost.tags ?? "",
          therapySlug: editingPost.therapySlug ?? "",
          published: editingPost.published,
        }
      : { published: false, therapySlug: "" },
  });

  const onSubmit = (data: PostForm) => {
    const payload = {
      ...data,
      tags: data.tags || null,
      therapySlug: data.therapySlug || null,
    };
    if (editing === "new") {
      createPost.mutate(payload);
    } else if (editing !== null) {
      updatePost.mutate({ id: editing, ...payload });
    }
  };

  const openNew = () => {
    reset({ published: false, therapySlug: "" });
    setEditing("new");
  };
  const openEdit = (id: number) => {
    const p = posts.find((x) => x.id === id);
    if (p) {
      reset({
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt ?? "",
        content: p.content ?? "",
        tags: p.tags ?? "",
        therapySlug: p.therapySlug ?? "",
        published: p.published,
      });
    }
    setEditing(id);
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold" style={{ color: "#0f2744" }}>
            Posts do Boletim
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {posts.length} post{posts.length !== 1 ? "s" : ""} cadastrado
            {posts.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={openNew} style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}>
          <Plus className="w-4 h-4 mr-2" /> Novo Post
        </Button>
      </div>

      {editing !== null && (
        <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-lg" style={{ color: "#0f2744" }}>
              {editing === "new" ? "Novo Post" : "Editar Post"}
            </h2>
            <button
              onClick={() => setEditing(null)}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Fechar formulário"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                  Título *
                </label>
                <Input
                  {...register("title")}
                  placeholder="Título do post"
                  onChange={(e) => {
                    register("title").onChange(e);
                    if (editing === "new") setValue("slug", slugify(e.target.value));
                  }}
                />
                {errors.title && (
                  <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                  Slug *
                </label>
                <Input {...register("slug")} placeholder="url-amigavel-do-post" />
                {errors.slug && <p className="text-xs text-red-500 mt-1">{errors.slug.message}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                Resumo
              </label>
              <Textarea
                {...register("excerpt")}
                rows={2}
                placeholder="Breve descrição..."
                className="resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                Conteúdo (Markdown)
              </label>
              <Textarea
                {...register("content")}
                rows={10}
                placeholder={"## Título\n\nConteúdo..."}
                className="font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                Terapia relacionada
              </label>
              <select
                {...register("therapySlug")}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Nenhuma (só no boletim geral)</option>
                {THERAPIES_CATALOG.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-400 mt-1">
                Se escolher uma terapia, o post aparece também na página dela.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                  Tags (JSON)
                </label>
                <Input {...register("tags")} placeholder='["tag1","tag2"]' />
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch
                  checked={watch("published") ?? false}
                  onCheckedChange={(v) => setValue("published", v)}
                />
                <span className="text-sm text-gray-600">Publicado</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                disabled={createPost.isPending || updatePost.isPending}
                style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}
              >
                <Check className="w-4 h-4 mr-2" />
                {editing === "new" ? "Criar Post" : "Salvar Alterações"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-400">Carregando...</div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center text-gray-400">Nenhum post cadastrado.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100" style={{ backgroundColor: "#f8f9fb" }}>
                <th className="text-left px-6 py-3 font-semibold text-gray-600">Título</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                  Terapia
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">
                  Data
                </th>
                <th className="px-4 py-3 font-semibold text-gray-600 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const therapyName = post.therapySlug
                  ? THERAPIES_CATALOG.find((t) => t.slug === post.therapySlug)?.name
                  : null;
                return (
                  <tr
                    key={post.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium" style={{ color: "#0f2744" }}>
                        {post.title}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">/blog/{post.slug}</div>
                    </td>
                    <td className="px-4 py-4 text-xs text-gray-500 hidden md:table-cell">
                      {therapyName ?? "—"}
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          post.published
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {post.published ? "Publicado" : "Rascunho"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-400 text-xs hidden lg:table-cell">
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("pt-BR")
                        : "—"}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(post.id)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-[#1a4a5c]"
                          aria-label={`Editar post ${post.title}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Remover este post?")) deletePost.mutate({ id: post.id });
                          }}
                          className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-gray-500 hover:text-red-500"
                          aria-label={`Remover post ${post.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
