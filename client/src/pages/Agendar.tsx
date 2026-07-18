import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useSearch } from "wouter";
import { trpc } from "@/lib/trpc";
import PublicLayout from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  formatPriceReais,
  getSessaoByTherapySlug,
  getSessoesOrdered,
  type SessaoItem,
} from "@/data/sessoesCatalog";

const WHATSAPP_NUMBER = "5511999999999";

const schema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  email: z.string().email("E-mail inválido"),
  message: z.string().min(10, "Mensagem deve ter ao menos 10 caracteres"),
});
type FormData = z.infer<typeof schema>;

function formatPriceOrConsulta(price: number | null): string {
  return price == null ? "Sob consulta" : formatPriceReais(price);
}

function buildInterestLabel(sessoes: SessaoItem[], totalReais: number | null): string {
  const names = sessoes.map((s) => s.name).join(", ");
  const total =
    totalReais == null ? "total sob consulta" : `total ${formatPriceReais(totalReais)}`;
  return `${names} · ${total}`;
}

function buildWhatsAppUrl(sessoes: SessaoItem[], totalReais: number | null, name?: string): string {
  const lines = [
    "Olá, Moisés! Gostaria de agendar sessão(ões).",
    "",
    ...sessoes.map(
      (s) =>
        `• ${s.name} — ${formatPriceOrConsulta(s.priceReais)} — ${s.durationMinutes} min`
    ),
    "",
    `Total: ${totalReais == null ? "Sob consulta (há item sem preço fixo)" : formatPriceReais(totalReais)}`,
  ];
  if (name?.trim()) lines.push(`Nome: ${name.trim()}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function Agendar() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const terapiaSlug = params.get("terapia") || "";
  const sessoes = useMemo(() => getSessoesOrdered(), []);

  const initialSessao =
    getSessaoByTherapySlug(terapiaSlug) ?? sessoes.find((s) => s.featured) ?? sessoes[0];

  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSessao ? [initialSessao.id] : []
  );
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const fromQuery = getSessaoByTherapySlug(terapiaSlug);
    if (fromQuery) {
      setSelectedIds((prev) =>
        prev.includes(fromQuery.id) ? prev : [...prev, fromQuery.id]
      );
    }
  }, [terapiaSlug]);

  const selectedList = useMemo(
    () => sessoes.filter((s) => selectedIds.includes(s.id)),
    [sessoes, selectedIds]
  );

  const totalReais = useMemo(() => {
    if (selectedList.length === 0) return 0;
    if (selectedList.some((s) => s.priceReais == null)) return null;
    return selectedList.reduce((sum, s) => sum + (s.priceReais ?? 0), 0);
  }, [selectedList]);

  const submit = trpc.contact.submit.useMutation({
    onSuccess: () => setSent(true),
    onError: () => toast.error("Erro ao enviar pedido. Tente novamente ou use o WhatsApp."),
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    if (selectedList.length === 0 || sent) return;
    setValue(
      "message",
      `Olá! Gostaria de agendar: ${buildInterestLabel(selectedList, totalReais)}. Por favor, indiquem horários disponíveis.`
    );
  }, [selectedIds.join(","), sent, setValue, selectedList, totalReais]);

  const nameValue = watch("name");

  const toggleSessao = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setSent(false);
  };

  const onSubmit = (data: FormData) => {
    if (selectedList.length === 0) {
      toast.error("Selecione ao menos uma sessão.");
      return;
    }
    submit.mutate({
      name: data.name,
      email: data.email,
      therapyInterest: buildInterestLabel(selectedList, totalReais),
      message: data.message,
    });
  };

  return (
    <PublicLayout>
      <section
        className="py-16 lg:py-20"
        style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: "#d4b483" }}
          >
            Agendamento
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Marque sua sessão
          </h1>
          <div className="h-0.5 w-12 rounded mx-auto mb-6" style={{ backgroundColor: "#b8975a" }} />
          <p className="text-white/60 max-w-xl mx-auto text-lg">
            Escolha uma ou mais sessões, confira o valor e envie seu pedido. Moisés retorna para
            confirmar o horário.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-8 lg:gap-10">
            <div>
              <h2 className="font-serif text-2xl font-bold mb-2" style={{ color: "#0f2744" }}>
                Escolha as sessões
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Você pode selecionar várias. Valores de referência — confirme na conversa.
              </p>
              <div className="space-y-3">
                {sessoes.map((sessao) => {
                  const active = selectedIds.includes(sessao.id);
                  return (
                    <button
                      key={sessao.id}
                      type="button"
                      onClick={() => toggleSessao(sessao.id)}
                      className={`w-full text-left rounded-2xl border p-5 transition-all ${
                        active
                          ? "border-[#b8975a] shadow-md bg-white"
                          : "border-gray-100 bg-white hover:border-gray-200 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className="font-serif font-bold text-base"
                              style={{ color: "#0f2744" }}
                            >
                              {sessao.name}
                            </span>
                            {sessao.featured && (
                              <span
                                className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: "#e8f0f5", color: "#1a4a5c" }}
                              >
                                Destaque
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 leading-relaxed">{sessao.description}</p>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-2">
                            <Clock className="w-3.5 h-3.5" />
                            {sessao.durationMinutes} minutos
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className="font-serif font-bold text-lg"
                            style={{ color: active ? "#b8975a" : "#1a4a5c" }}
                          >
                            {formatPriceOrConsulta(sessao.priceReais)}
                          </div>
                          {active && (
                            <div className="text-xs font-medium mt-1" style={{ color: "#4a7c6f" }}>
                              Selecionada
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Quer só tirar dúvidas?{" "}
                <Link href="/contato" className="underline underline-offset-2" style={{ color: "#1a4a5c" }}>
                  Página de contato
                </Link>
              </p>
            </div>

            <div>
              <div className="lg:sticky lg:top-24 space-y-4">
                <div
                  className="rounded-2xl p-6 text-white"
                  style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a4a5c 100%)" }}
                >
                  <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "#d4b483" }}>
                    Resumo
                  </p>
                  {selectedList.length > 0 ? (
                    <>
                      <ul className="space-y-2 mb-4">
                        {selectedList.map((s) => (
                          <li key={s.id} className="text-sm text-white/85">
                            <span className="font-medium text-white">{s.name}</span>
                            <span className="text-white/50">
                              {" "}
                              · {s.durationMinutes} min · {formatPriceOrConsulta(s.priceReais)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-white/50 text-xs mb-2">
                        {selectedList.length}{" "}
                        {selectedList.length === 1 ? "sessão" : "sessões"}
                      </p>
                      <div className="text-3xl font-serif font-bold" style={{ color: "#d4b483" }}>
                        {totalReais == null ? "Sob consulta" : formatPriceReais(totalReais)}
                      </div>
                    </>
                  ) : (
                    <p className="text-white/60 text-sm">Selecione ao menos uma sessão à esquerda.</p>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  {sent ? (
                    <div className="text-center py-6">
                      <CheckCircle2 className="w-14 h-14 mx-auto mb-3" style={{ color: "#4a7c6f" }} />
                      <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "#0f2744" }}>
                        Pedido enviado!
                      </h3>
                      <p className="text-sm text-gray-500 mb-5">
                        Recebemos seu interesse em {selectedList.map((s) => s.name).join(", ")}. Em
                        breve Moisés confirma o horário.
                      </p>
                      <Button variant="outline" onClick={() => setSent(false)}>
                        Enviar outro pedido
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <h3 className="font-serif text-lg font-bold" style={{ color: "#0f2744" }}>
                        Solicitar agendamento
                      </h3>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                          Nome *
                        </label>
                        <Input {...register("name")} placeholder="Seu nome" />
                        {errors.name && (
                          <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                          E-mail *
                        </label>
                        <Input {...register("email")} type="email" placeholder="seu@email.com" />
                        {errors.email && (
                          <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: "#0f2744" }}>
                          Mensagem *
                        </label>
                        <Textarea
                          {...register("message")}
                          rows={4}
                          placeholder="Horários preferidos, dúvidas..."
                          className="resize-none"
                        />
                        {errors.message && (
                          <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
                        )}
                      </div>
                      <Button
                        type="submit"
                        disabled={selectedList.length === 0 || submit.isPending}
                        className="w-full font-semibold"
                        style={{ backgroundColor: "#b8975a", color: "white", border: "none" }}
                      >
                        {submit.isPending ? "Enviando..." : "Enviar pedido de agendamento"}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </form>
                  )}

                  {selectedList.length > 0 && (
                    <a
                      href={buildWhatsAppUrl(selectedList, totalReais, nameValue)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold border border-green-200 text-green-700 bg-green-50 hover:bg-green-100 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Confirmar pelo WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
