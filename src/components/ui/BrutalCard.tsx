import type { PropsWithChildren } from "react";

type BrutalCardProps = PropsWithChildren<{
  title?: string;
  eyebrow?: string;
  className?: string;
}>;

export function BrutalCard({
  children,
  title,
  eyebrow,
  className = "",
}: BrutalCardProps) {
  return (
    <section
      className={[
        "border-4 border-black bg-white p-5 shadow-[8px_8px_0_0_#000]",
        className,
      ].join(" ")}
    >
      {(eyebrow || title) && (
        <header className="mb-4 border-b-4 border-black pb-3">
          {eyebrow ? (
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-700">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="text-2xl font-black uppercase leading-none tracking-tight">
              {title}
            </h2>
          ) : null}
        </header>
      )}

      {children}
    </section>
  );
}
