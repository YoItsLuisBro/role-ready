/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from "react";

export function hasVisibleProjects(
  items: {
    name: string;
    role: string;
    description: string;
    technologies: string[];
  }[],
) {
  return items.some(
    (item) =>
      item.name ||
      item.role ||
      item.description ||
      item.technologies.length > 0,
  );
}

export function hasVisibleSkills(
  items: {
    title: string;
    skills: string[];
  }[],
) {
  return items.some((item) => item.title || item.skills.length > 0);
}

export function SectionWrapper({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-2 text-lg font-black uppercase">{title}</h2>
      {children}
    </section>
  );
}
