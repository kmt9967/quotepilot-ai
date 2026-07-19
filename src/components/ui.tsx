import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-white/[0.08] bg-[#0d0f14] ${className}`}>{children}</section>;
}
export function SectionHeading({ icon, title, eyebrow }: { icon: ReactNode; title: string; eyebrow?: string }) {
  return <div className="mb-5 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">{icon}</span><div>{eyebrow && <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-[.18em] text-zinc-500">{eyebrow}</p>}<h2 className="text-base font-semibold tracking-tight text-white">{title}</h2></div></div>;
}
export function Badge({ children, cyan = false }: { children: ReactNode; cyan?: boolean }) {
  return <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] ${cyan ? "border-cyan-400/20 bg-cyan-400/[.07] text-cyan-300" : "border-violet-400/20 bg-violet-400/[.08] text-violet-300"}`}>{children}</span>;
}
