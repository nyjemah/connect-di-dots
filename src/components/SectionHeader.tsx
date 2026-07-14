import { ReactNode } from "react";

const DOT_CLASSES = {
  red: "bg-dot-red",
  amber: "bg-dot-amber",
  teal: "bg-dot-teal",
  purple: "bg-dot-purple",
} as const;

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  level?: 1 | 2 | 3;
  dot?: keyof typeof DOT_CLASSES;
}

const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "left",
  level = 2,
  dot = "amber",
}: SectionHeaderProps) => {
  const Heading = `h${level}` as "h1" | "h2" | "h3";

  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div
          className={`mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${DOT_CLASSES[dot]}`} aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <Heading className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-6 text-base font-light leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
