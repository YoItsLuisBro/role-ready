import type { PropsWithChildren } from "react";

type BuilderItemCardProps = PropsWithChildren<{
  title: string;
  onRemove?: () => void;
}>;

export function BuilderItemCard({
  title,
  onRemove,
  children,
}: BuilderItemCardProps) {
  return (
    <div className="space-y-4 border-[3px] border-black bg-role-paper p-4 shadow-[4px_4px_0_0_#000]">
      <div className="flex items-center justify-between gap-3 border-b-[3px] border-black pb-3">
        <h4 className="text-sm font-black uppercase tracking-[0.12em]">
          {title}
        </h4>

        {onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            className="border-[3px] border-black bg-black px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-white shadow-[3px_3px_0_0_#000] transition-transform hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Remove
          </button>
        ) : null}
      </div>

      {children}
    </div>
  );
}
