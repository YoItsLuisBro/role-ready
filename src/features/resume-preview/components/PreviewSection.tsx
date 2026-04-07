import type { PropsWithChildren } from "react";

type PreviewSectionProps = PropsWithChildren<{
  title: string;
}>;

export function PreviewSection({ title, children }: PreviewSectionProps) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-black uppercase">{title}</h2>
      <div className="text-sm leading-7">{children}</div>
    </section>
  );
}
