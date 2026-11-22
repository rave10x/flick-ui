import type { ReactNode } from "react";

/** Page column with dotted vertical rails, like a blueprint margin. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="mx-auto w-full max-w-[1180px] border-x border-dotted border-rail">
      <div className={className}>{children}</div>
    </div>
  );
}

export function Divider() {
  return <div className="dots-h mx-auto max-w-[1180px]" aria-hidden />;
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="hl">{children}</span>;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
        <rect width="24" height="24" rx="7" fill="var(--brand)" />
        <path d="M6 15c2.2 0 2.2-6 4.5-6s2.3 6 4.5 6 2.3-6 3-6" stroke="var(--brand-ink)" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
      Fathom
    </span>
  );
}
