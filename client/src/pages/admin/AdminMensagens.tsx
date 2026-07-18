import AdminLayout from "./AdminLayout";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Trash2, CheckCheck, Mail } from "lucide-react";

export default function AdminMensagens() {
  const utils = trpc.useUtils();
  const { data: messages = [], isLoading } = trpc.admin.listMessages.useQuery();
  const markRead = trpc.admin.markMessageRead.useMutation({
    onSuccess: () => utils.admin.listMessages.invalidate(),
  });
  const deleteMsg = trpc.admin.deleteMessage.useMutation({
    onSuccess: () => { utils.admin.listMessages.invalidate(); toast.success("Mensagem removida."); },
  });

  const unread = messages.filter((m) => !m.read).length;

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold" style={{ color: "#0f2744" }}>Mensagens de Contato</h1>
        <p className="text-gray-500 text-sm mt-1">
          {messages.length} mensagem{messages.length !== 1 ? "s" : ""} recebida{messages.length !== 1 ? "s" : ""}
          {unread > 0 && <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "#b8975a" }}>{unread} não lida{unread > 1 ? "s" : ""}</span>}
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-400">Carregando...</div>
      ) : messages.length === 0 ? (
        <div className="text-center py-20">
          <Mail className="w-12 h-12 mx-auto mb-4 text-gray-200" />
          <p className="text-gray-400">Nenhuma mensagem recebida.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className={`bg-white rounded-2xl p-6 border shadow-sm transition-colors ${!m.read ? "border-[#b8975a]/30" : "border-gray-100"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)" }}>
                    {m.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-semibold text-sm" style={{ color: "#0f2744" }}>{m.name}</span>
                      {!m.read && <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#b8975a" }} />}
                      <span className="text-xs text-gray-400">{new Date(m.createdAt).toLocaleString("pt-BR")}</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-1">{m.email}</div>
                    {m.therapyInterest && (
                      <div className="text-xs font-medium mb-2" style={{ color: "#b8975a" }}>
                        Interesse: {m.therapyInterest}
                      </div>
                    )}
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{m.message}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {!m.read && (
                    <button onClick={() => markRead.mutate({ id: m.id })}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-[#1a4a5c]" title="Marcar como lida">
                      <CheckCheck className="w-4 h-4" />
                    </button>
                  )}
                  <button onClick={() => { if (confirm("Remover esta mensagem?")) deleteMsg.mutate({ id: m.id }); }}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors text-gray-400 hover:text-red-500" title="Remover">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-50 flex gap-3">
                <a href={`mailto:${m.email}`}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors hover:bg-gray-50"
                  style={{ borderColor: "#1a4a5c", color: "#1a4a5c" }}>
                  Responder por e-mail
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}

