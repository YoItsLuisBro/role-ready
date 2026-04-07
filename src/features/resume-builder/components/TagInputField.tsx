import { BrutalInput } from "../../../components/ui/BrutalInput";

type TagInputFieldProps = {
  label: string;
  value: string[];
  placeholder?: string;
  onChange: (nextValue: string[]) => void;
};

export function TagInputField({
  label,
  value,
  placeholder,
  onChange,
}: TagInputFieldProps) {
  return (
    <BrutalInput
      label={label}
      value={value.join(", ")}
      onChange={(event) => {
        const nextValue = event.target.value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        onChange(nextValue);
      }}
      placeholder={placeholder}
    />
  );
}
