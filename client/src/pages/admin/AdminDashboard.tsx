import { Link } from "wouter";
import AdminLayout from "./AdminLayout";
import { trpc } from "@/lib/trpc";
import { FileText, Stethoscope, MessageSquare, ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  const { data: posts = [], isLoading: loadingPosts } = trpc.admin.listPosts.useQuery();
  const { data: therapies = [], isLoading: loadingTherapies } = trpc.admin.listTherapies.useQuery();
  const { data: messages = [], isLoading: loadingMessages } = trpc.admin.listMessages.useQuery();

  const publishedPosts = posts.filter((p) => p.published).length;
  const unreadMessages = messages.filter((m) => !m.read).length;
  const publishedTherapies = therapies.filter((t) => t.published).length;
  const isLoading = loadingPosts || loadingTherapies || loadingMessages;

  const cards = [
    {
      label: "Posts do Blog",
      value: posts.length,
      detail: `${publishedPosts} publicados`,
      href: "/admin/posts",
      icon: FileText,
    },
    {
      label: "Terapias",
      value: therapies.length,
      detail: `${publishedTherapies} publicadas`,
      href: "/admin/terapias",
      icon: Stethoscope,
    },
    {
      label: "Mensagens",
      value: messages.length,
      detail: unreadMessages > 0 ? `${unreadMessages} não lidas` : "Todas lidas",
      href: "/admin/mensagens",
      icon: MessageSquare,
    },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold" style={{ color: "#0f2744" }}>
          Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">Visão geral do portal de terapias.</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-400">Carregando...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link key={card.href} href={card.href}>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #1a4a5c, #0f2744)" }}
                  >
                    <card.icon className="w-5 h-5 text-white" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </div>
                <div className="text-3xl font-bold mb-1" style={{ color: "#0f2744" }}>
                  {card.value}
                </div>
                <div className="font-medium text-sm" style={{ color: "#0f2744" }}>
                  {card.label}
                </div>
                <div className="text-xs text-gray-400 mt-1">{card.detail}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
