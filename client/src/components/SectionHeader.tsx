interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({ eyebrow, title, subtitle, centered = false, light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "#b8975a" }}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-3xl md:text-4xl font-bold leading-tight mb-3 ${light ? "text-white" : ""}`}
        style={!light ? { color: "#0f2744" } : {}}>
        {title}
      </h2>
      {centered && (
        <div className={`h-0.5 w-12 rounded mx-auto mb-4`} style={{ backgroundColor: "#b8975a" }} />
      )}
      {!centered && (
        <div className="h-0.5 w-12 rounded mb-4" style={{ backgroundColor: "#b8975a" }} />
      )}
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-white/70" : "text-gray-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

