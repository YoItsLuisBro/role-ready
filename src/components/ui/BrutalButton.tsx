import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type BrutalButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement>
> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function BrutalButton({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: BrutalButtonProps) {
  const variantClasses = {
    primary:
      "bg-[var(--color-accent)] text-black hover:-translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    secondary:
      "bg-black text-white hover:-translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    ghost:
      "bg-white text-black hover:-translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  };

  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center border-4 border-black px-4 py-3",
        "text-sm font-black uppercase tracking-[0.14em]",
        "shadow-[6px_6px_0_0_#000] transition-transform",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
