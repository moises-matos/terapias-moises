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

const therapySchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  slug: z.string().min(1, "Slug obrigatório").regex(/^[a-z0-9-]+$/, "Apenas letras minúsculas, números e hífens"),
  tagline: z.string().optional(),
  description: z.string().optional(),
  howItWorks: z.string().optional(),
  benefits: z.string().optional(),
  indications: z.string().optional(),
  faq: z.string().optional(),
  iconName: z.string().optional(),
  sortOrder: z.number().int().optional(),
  published: z.boolean().optional(),
});
type TherapyForm = z.infer<typeof therapySchema>;

function slugify(str: string) {
  return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

export default function AdminTerapias() {
  const utils = trpc.useUtils();
  const { data: therapies = [], isLoading } = trpc.admin.listTherapies.useQuery();
  const [editing, setEditing] = useState<number | "new" | null>(null);

  const createTherapy = trpc.admin.createTherapy.useMutation({
    onSuccess: () => { utils.admin.listTherapies.invalidate(); utils.therapies.list.invalidate(); setEditing(null); toast.success("Terapia criada!"); },
    onError: () => toast.error("Erro ao criar terapia."),
  });
  const updateTherapy = trpc.admin.updateTherapy.useMutation({
    onSuccess: () => { utils.admin.listTherapies.invalidate(); utils.therapies.list.invalidate(); setEditing(null); toast.success("Terapia atualizada!"); },
    onError: () => toast.error("Erro ao atualizar terapia."),
  });
  const deleteTherapy = trpc.admin.deleteTherapy.useMutation({
    onSuccess: () => { utils.admin.listTherapies.invalidate(); utils.therapies.list.invalidate(); toast.success("Terapia removida."); },
    onError: () => toast.error("Erro ao remover terapia."),
  });

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    resolver: zodResolver(therapySchema),
    defaultValues: { published: true, sortOrder: 0 },
  });

  const onSubmit = (data: TherapyForm) => {
    if (editing === "new") createTherapy.mutate(data);
    else if (editing !== null) updateTherapy.mutate({ id: editing, ...data });
  };

  const openNew = () => { reset({ published: true, sortOrder: 0 }); setEditing("new"); };
  const openEdit = (id: number) => {
    const t = therapies.find((x) => x.id === id);
    if (t) reset({ name: t.name, slug: t.slug, tagline: t.tagline ?? "", description: t.description ?? "", howItWorks: t.howItWorks ?? "", benefits: t.benefits ?? "", indications: t.indications ?? "", faq: t.faq ?? "", iconName: t.iconName ?? "", sortOrder: t.sortOrder ?? 0, published: t.published });
    setEditing(id);
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold" style={{ color: "#0f2744" }}>Terapias</h1>
          <p className="text-gray-500 text-sm mt-1">{therapies.length} terapia{therapies.length !== 1 ? "s" : ""} cadastrada{therapies.length !== 1 ? "s" : ""}</p>
        </div>
        <Button onClick={openNew} style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}>
          <Plus className="w-4 h-4 mr-2" /> Nova Terapia
        </Button>
      </div>

      {editing !== null && (
        <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-lg" style={{ color: "#0f2744" }}>
              {editing === "new" ? "Nova Terapia" : "Editar Terapia"}
            </h2>
            <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Nome *</label>
                <Input {...register("name")} placeholder="Nome da terapia"
                  onChange={(e) => { register("name").onChange(e); if (editing === "new") setValue("slug", slugify(e.target.value)); }} />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Slug *</label>
                <Input {...register("slug")} placeholder="nome-da-terapia" />
                {errors.slug && <p className="text-xs text-red-500 mt-1">{errors.slug.message}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Tagline</label>
              <Input {...register("tagline")} placeholder="Frase de destaque da terapia" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Descrição</label>
              <Textarea {...register("description")} rows={3} placeholder="Descrição completa da terapia..." className="resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Como Funciona</label>
              <Textarea {...register("howItWorks")} rows={3} placeholder="Explique como a terapia funciona na prática..." className="resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Benefícios (JSON)</label>
                <Textarea {...register("benefits")} rows={3} placeholder='["Benefício 1","Benefício 2"]' className="font-mono text-xs resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Indicações (JSON)</label>
                <Textarea {...register("indications")} rows={3} placeholder='["Indicação 1","Indicação 2"]' className="font-mono text-xs resize-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>FAQ (JSON)</label>
              <Textarea {...register("faq")} rows={4} placeholder='[{"q":"Pergunta?","a":"Resposta."}]' className="font-mono text-xs resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Ícone (Lucide)</label>
                <Input {...register("iconName")} placeholder="Brain, Palette, Zap..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Ordem</label>
                <Input type="number" {...register("sortOrder", { valueAsNumber: true })} placeholder="0" />
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch checked={watch("published") ?? true} onCheckedChange={(v) => setValue("published", v)} />
                <span className="text-sm text-gray-600">Publicada</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={createTherapy.isPending || updateTherapy.isPending}
                style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}>
                <Check className="w-4 h-4 mr-2" />
                {editing === "new" ? "Criar Terapia" : "Salvar Alterações"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancelar</Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-400">Carregando...</div>
        ) : therapies.length === 0 ? (
          <div className="p-8 text-center text-gray-400">Nenhuma terapia cadastrada.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100" style={{ backgroundColor: "#f8f9fb" }}>
                <th className="text-left px-6 py-3 font-semibold text-gray-600">Nome</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Ordem</th>
                <th className="px-4 py-3 font-semibold text-gray-600 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {therapies.map((t) => (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium" style={{ color: "#0f2744" }}>{t.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">/terapias/{t.slug}</div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {t.published ? "Publicada" : "Oculta"}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-400 text-xs hidden lg:table-cell">{t.sortOrder ?? 0}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(t.id)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-[#1a4a5c]">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if (confirm("Remover esta terapia?")) deleteTherapy.mutate({ id: t.id }); }}
                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-gray-500 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
