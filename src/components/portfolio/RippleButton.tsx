import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline";

const styles: Record<Variant, string> = {
  primary:
    "bg-[color:var(--accent)] text-[color:var(--accent-foreground)] hover:bg-[color:var(--accent)]/90",
  ghost:
    "bg-white/50 text-[color:var(--ink)] hover:bg-white/70 border border-white/60",
  outline:
    "bg-transparent text-[color:var(--ink)] border border-[color:var(--ink)]/25 hover:bg-white/50",
};

function spawn(e: React.MouseEvent<HTMLElement>) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const span = document.createElement("span");
  span.className = "ripple-span";
  span.style.width = span.style.height = `${size}px`;
  span.style.left = `${e.clientX - rect.left - size / 2}px`;
  span.style.top = `${e.clientY - rect.top - size / 2}px`;
  target.appendChild(span);
  setTimeout(() => span.remove(), 650);
}

const base =
  "ripple-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-[Inter] cursor-pointer select-none";

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}
export const RippleButton = forwardRef<HTMLButtonElement, BtnProps>(
  ({ variant = "primary", className = "", onClick, children, ...rest }, ref) => (
    <button
      ref={ref}
      className={`${base} ${styles[variant]} ${className}`}
      onClick={(e) => { spawn(e); onClick?.(e); }}
      {...rest}
    >
      {children}
    </button>
  )
);
RippleButton.displayName = "RippleButton";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}
export function RippleLink({ variant = "primary", className = "", onClick, children, ...rest }: LinkProps) {
  return (
    <a
      className={`${base} ${styles[variant]} ${className}`}
      onClick={(e) => { spawn(e); onClick?.(e); }}
      {...rest}
    >
      {children}
    </a>
  );
}
