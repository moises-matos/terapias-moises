import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface PublicLayoutProps {
  children: ReactNode;
  /** When true, the hero area sits flush under the transparent header */
  transparentHeader?: boolean;
}

export default function PublicLayout({ children, transparentHeader = false }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb" }}>
      <Header transparent={transparentHeader} />
      <main className={`flex-1 ${transparentHeader ? "" : "pt-16 lg:pt-20"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
