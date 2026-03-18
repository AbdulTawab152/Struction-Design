import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ title, subtitle, centered = false, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-12", centered && "text-center", className)}>
      {subtitle && (
        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-black text-foreground uppercase">
        {title}
      </h2>
      <div className={cn("h-1.5 w-24 bg-primary mt-6", centered && "mx-auto")} />
    </Reveal>
  );
}
