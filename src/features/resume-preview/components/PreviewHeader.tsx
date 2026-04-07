import type { ResumePersonalInfo } from "../../../types/resume";

type PreviewHeaderProps = {
  personal: ResumePersonalInfo;
};

export function PreviewHeader({ personal }: PreviewHeaderProps) {
  const metaLine = [
    personal.targetRole || "Target Role",
    personal.location || "Your Location",
  ].join(" • ");

  const contactLine =
    [
      personal.email,
      personal.phone,
      personal.website,
      personal.linkedin,
      personal.github,
    ]
      .filter(Boolean)
      .join(" • ") || "Email • Phone • Website";

  return (
    <div className="border-b-[3px] border-black pb-4 print:pb-3">
      <h1 className="text-4xl font-black uppercase leading-none tracking-tight">
        {personal.fullName || "Your Name Here"}
      </h1>

      <p className="mt-2 text-sm font-bold uppercase tracking-widest">
        {metaLine}
      </p>

      <p className="mt-4 text-sm leading-7">{contactLine}</p>
    </div>
  );
}
