import type { TextareaHTMLAttributes } from "react";

type BrutalTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function BrutalTextarea({
  label,
  className = "",
  id,
  ...props
}: BrutalTextareaProps) {
  return (
    <label className="block space-y-2">
      <span className="text-[11px] font-black uppercase tracking-[0.18em]">
        {label}
      </span>
      <textarea
        id={id}
        className={[
          "min-h-32 w-full resize-y border-4 border-black bg-white px-3 py-3 outline-none",
          "text-sm font-semibold leading-6",
          "focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-[-2px_-2px_0_0_#000]",
          className,
        ].join(" ")}
        {...props}
      />
    </label>
  );
}
