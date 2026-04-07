import type { InputHTMLAttributes } from "react";

type BrutalInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function BrutalInput({
  label,
  className = "",
  id,
  ...props
}: BrutalInputProps) {
  return (
    <label className="block space-y-2">
      <span className="text-[11px] font-black uppercase tracking-[0.18em]">
        {label}
      </span>
      <input
        id={id}
        className={[
          "w-full border-4 border-black bg-white px-3 py-3 outline-none",
          "text-sm font-semibold",
          "focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-[-2px_-2px_0_0_#000]",
          className,
        ].join(" ")}
        {...props}
      />
    </label>
  );
}
