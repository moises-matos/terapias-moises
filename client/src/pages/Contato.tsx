import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { trpc } from "@/lib/trpc";
import PublicLayout from "@/components/PublicLayout";
import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { MessageCircle, Mail, MapPin, Clock, Instagram, Facebook, Youtube, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useSearch } from "wouter";

const schema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  email: z.string().email("E-mail inválido"),
  therapyInterest: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter ao menos 10 caracteres"),
});
type FormData = z.infer<typeof schema>;

export default function Contato() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const preselectedTherapy = params.get("terapia") || "";
  const [sent, setSent] = useState(false);
  const { data: therapies = [] } = trpc.therapies.list.useQuery();
  const submit = trpc.contact.submit.useMutation({
    onSuccess: () => { setSent(true); },
    onError: () => toast.error("Erro ao enviar mensagem. Tente novamente."),
  });

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { therapyInterest: preselectedTherapy },
  });

  const onSubmit = (data: FormData) => submit.mutate(data);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: "#d4b483" }}>Fale Conosco</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Contato & Agendamento</h1>
          <div className="h-0.5 w-12 rounded mx-auto mb-6" style={{ backgroundColor: "#b8975a" }} />
          <p className="text-white/60 max-w-xl mx-auto">
            Entre em contato para agendar sua sessão ou tirar dúvidas sobre as terapias.
          </p>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Informações de contato */}
            <div className="space-y-6">
              <SectionHeader eyebrow="Informações" title="Como nos encontrar" />
              {[
                { icon: MapPin, label: "Endereço", value: "São Paulo, SP — Atendimento presencial e online" },
                { icon: Mail, label: "E-mail", value: "contato@terapiasmoises.com.br" },
                { icon: Clock, label: "Horário", value: "Segunda a Sexta: 8h às 20h\nSábado: 8h às 14h" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "#e8f0f5" }}>
                    <item.icon className="w-5 h-5" style={{ color: "#1a4a5c" }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#b8975a" }}>{item.label}</div>
                    <div className="text-sm text-gray-600 whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}

              {/* WhatsApp */}
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:border-green-200 transition-colors group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#dcfce7" }}>
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide mb-1 text-green-600">WhatsApp</div>
                  <div className="text-sm text-gray-600">(11) 99999-9999</div>
                </div>
              </a>

              {/* Redes sociais */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide mb-4" style={{ color: "#b8975a" }}>Redes Sociais</div>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                  ].map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:opacity-80"
                      style={{ backgroundColor: "#e8f0f5" }}>
                      <s.icon className="w-5 h-5" style={{ color: "#1a4a5c" }} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                {sent ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "#4a7c6f" }} />
                    <h3 className="font-serif text-2xl font-bold mb-3" style={{ color: "#0f2744" }}>Mensagem enviada!</h3>
                    <p className="text-gray-500 mb-6">Obrigado pelo contato. Moisés responderá em breve.</p>
                    <Button onClick={() => setSent(false)} variant="outline" className="border-[#1a4a5c] text-[#1a4a5c]">
                      Enviar outra mensagem
                    </Button>
                  </div>
                ) : (
                  <>
                    <SectionHeader eyebrow="Formulário" title="Envie sua mensagem" />
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Nome *</label>
                          <Input {...register("name")} placeholder="Seu nome completo"
                            className="border-gray-200 focus:border-[#1a4a5c]" />
                          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>E-mail *</label>
                          <Input {...register("email")} type="email" placeholder="seu@email.com"
                            className="border-gray-200 focus:border-[#1a4a5c]" />
                          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Terapia de Interesse</label>
                        <Select onValueChange={(v) => setValue("therapyInterest", v)} defaultValue={preselectedTherapy}>
                          <SelectTrigger className="border-gray-200 focus:border-[#1a4a5c]">
                            <SelectValue placeholder="Selecione uma terapia (opcional)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nao-informado">Não tenho preferência</SelectItem>
                            {therapies.map((t) => (
                              <SelectItem key={t.slug} value={t.name}>{t.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>Mensagem *</label>
                        <Textarea {...register("message")} rows={5}
                          placeholder="Conte um pouco sobre o que você busca ou sua dúvida..."
                          className="border-gray-200 focus:border-[#1a4a5c] resize-none" />
                        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                      </div>
                      <Button type="submit" disabled={submit.isPending} size="lg"
                        className="w-full font-semibold" style={{ backgroundColor: "#1a4a5c", color: "white", border: "none" }}>
                        {submit.isPending ? "Enviando..." : "Enviar Mensagem"}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

