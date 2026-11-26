import type { ReactNode } from "react";
import { Sparkle } from "./Sparkle";

type Tone = "light" | "dark";

/* Etiqueta de sección: marca + texto + línea punteada (como en vaishaliayurveda.com) */
export function SectionLabel({
  children,
  tone = "light",
  line = true,
}: {
  children: ReactNode;
  tone?: Tone;
  line?: boolean;
}) {
  const border = tone === "dark" ? "border-ivory/35" : "border-ink/30";
  return (
    <p
      className={`flex items-center gap-2.5 text-label ${
        line ? `border-b border-dotted pb-3 ${border}` : ""
      }`}
    >
      <Sparkle className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Botón en píldora con flecha en círculo */
const PILL =
  "group inline-flex items-center gap-3 rounded-full border py-1.5 pl-5 pr-1.5 text-body font-medium transition";
const PILL_TONE: Record<Tone, string> = {
  light: "border-ink/40 text-ink hover:bg-ink hover:text-ivory",
  dark: "border-ivory/50 text-ivory hover:bg-ivory hover:text-ink",
};
const DOT_TONE: Record<Tone, string> = {
  light: "bg-ink text-ivory group-hover:bg-ivory group-hover:text-ink",
  dark: "bg-ivory text-ink group-hover:bg-ink group-hover:text-ivory",
};

function PillInner({ children, tone }: { children: ReactNode; tone: Tone }) {
  return (
    <>
      {children}
      <span className={`grid h-9 w-9 place-items-center rounded-full transition ${DOT_TONE[tone]}`}>
        <Arrow className="h-4 w-4" />
      </span>
    </>
  );
}

export function PillLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <a href={href} className={`${PILL} ${PILL_TONE[tone]} ${className}`}>
      <PillInner tone={tone}>{children}</PillInner>
    </a>
  );
}

export function PillButton({
  children,
  tone = "light",
  className = "",
  onClick,
  type = "submit",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  onClick?: () => void;
  type?: "submit" | "button";
}) {
  return (
    <button type={type} onClick={onClick} className={`${PILL} ${PILL_TONE[tone]} ${className}`}>
      <PillInner tone={tone}>{children}</PillInner>
    </button>
  );
}
