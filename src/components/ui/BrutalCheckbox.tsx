import type { InputHTMLAttributes } from "react";

type BrutalCheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
};

export function BrutalCheckbox({
  label,
  className = "",
  ...props
}: BrutalCheckboxProps) {
  return (
    <label className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.12em]">
      <input
        type="checkbox"
        className={[
          "h-5 w-5 appearance-none border-[3px] border-black bg-white",
          "checked:bg-black",
          className,
        ].join(" ")}
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
