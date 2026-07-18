import { ReactNode, useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import TerapiasSidebar from "@/components/TerapiasSidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { List } from "lucide-react";

type TerapiasLayoutProps = {
  children: ReactNode;
  /** Optional full-bleed hero rendered above the sidebar grid */
  hero?: ReactNode;
};

export default function TerapiasLayout({ children, hero }: TerapiasLayoutProps) {
  const [open, setOpen] = useState(false);

  return (
    <PublicLayout>
      {hero}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Mobile nav trigger */}
        <div className="lg:hidden mb-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start gap-2 border-gray-200"
                style={{ color: "#0f2744" }}
              >
                <List className="w-4 h-4" />
                Navegar pelas terapias
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100%,20rem)] overflow-y-auto p-0">
              <SheetHeader className="px-5 pt-5 pb-3 border-b border-gray-100">
                <SheetTitle className="font-serif text-left" style={{ color: "#0f2744" }}>
                  Terapias
                </SheetTitle>
              </SheetHeader>
              <div className="px-4 py-5">
                <TerapiasSidebar onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[16rem_minmax(0,1fr)] gap-8 lg:gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 pb-8">
              <TerapiasSidebar />
            </div>
          </aside>

          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </PublicLayout>
  );
}
