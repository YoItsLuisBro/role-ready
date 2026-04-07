import { Link } from "react-router";

import { BrutalButton } from "../components/ui/BrutalButton";
import { BrutalCard } from "../components/ui/BrutalCard";

const featureItems = [
  "Live editing with instant preview",
  "Three resume templates",
  "Projects, skills, and experience bullets",
  "Print and PDF export ready",
];

const valueCards = [
  {
    eyebrow: "01",
    title: "Fast",
    description:
      "Edit once, preview instantly, and keep the workflow focused from first draft to export.",
  },
  {
    eyebrow: "02",
    title: "Useful",
    description:
      "Build resumes with the sections people actually need when applying for real roles.",
  },
  {
    eyebrow: "03",
    title: "Sharp",
    description:
      "A brutalist builder shell outside, clean professional resume output inside.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Choose a template",
    description:
      "Start with a layout that fits your style, then tailor the content around it.",
  },
  {
    step: "02",
    title: "Build section by section",
    description:
      "Add experience, education, projects, and skills without losing the bigger picture.",
  },
  {
    step: "03",
    title: "Export with confidence",
    description:
      "Print or save as PDF with formatting designed for actual resume use.",
  },
];

export function HomePage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="border-4 border-black bg-role-accent p-6 shadow-[10px_10px_0_0_#000] md:p-8">
          <p className="mb-4 text-[11px] font-black uppercase tracking-[0.22em]">
            ROLE//READY
          </p>

          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
            Build a resume that feels sharp, fast, and ready to send.
          </h1>

          <p className="mt-6 max-w-2xl text-base font-semibold leading-7 md:text-lg">
            ROLE//READY is a brutalist resume builder with live preview, clean
            templates, and export-ready formatting for real applications.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/builder">
              <BrutalButton>Start Building</BrutalButton>
            </Link>

            <Link to="/templates">
              <BrutalButton variant="ghost">Browse Templates</BrutalButton>
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {featureItems.map((item) => (
              <div
                key={item}
                className="border-[3px] border-black bg-white px-4 py-3 text-xs font-black uppercase tracking-[0.12em] shadow-[4px_4px_0_0_#000]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <BrutalCard title="What It Does" eyebrow="Product">
            <p className="text-sm leading-7">
              Build resumes with a split-screen workflow that lets you edit on
              one side and review the final output on the other in real time.
            </p>
          </BrutalCard>

          <BrutalCard title="Why It Works" eyebrow="Approach">
            <ul className="space-y-3 text-sm font-bold uppercase tracking-[0.08em]">
              <li>Clear section-based editing</li>
              <li>Live preview while you type</li>
              <li>Multiple resume layouts</li>
              <li>Designed for practical export</li>
            </ul>
          </BrutalCard>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {valueCards.map((card) => (
          <BrutalCard
            key={card.title}
            title={card.title}
            eyebrow={card.eyebrow}
          >
            <p className="text-sm leading-7">{card.description}</p>
          </BrutalCard>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <BrutalCard title="Built for real use" eyebrow="Workflow">
          <div className="space-y-5">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="border-b-[3px] border-black pb-4 last:border-b-0 last:pb-0"
              >
                <p className="text-[11px] font-black uppercase tracking-[0.2em]">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-xl font-black uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </BrutalCard>

        <div className="border-4 border-black bg-white p-5 shadow-[8px_8px_0_0_#000] md:p-6">
          <div className="border-4 border-black bg-role-paper p-5">
            <div className="border-b-[3px] border-black pb-4">
              <p className="text-[11px] font-black uppercase tracking-[0.2em]">
                Live Builder Snapshot
              </p>
              <h2 className="mt-2 text-3xl font-black uppercase tracking-tight">
                Resume preview first.
              </h2>
              <p className="mt-3 text-sm leading-7">
                See your resume take shape as you edit sections, test layouts,
                and prepare a final export.
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border-[3px] border-black bg-role-panel p-4">
                <p className="text-[11px] font-black uppercase tracking-[0.18em]">
                  Builder
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-3 border-2 border-black bg-white" />
                  <div className="h-3 border-2 border-black bg-white" />
                  <div className="h-3 w-4/5 border-2 border-black bg-white" />
                  <div className="h-16 border-2 border-black bg-white" />
                </div>
              </div>

              <div className="border-[3px] border-black bg-white p-4">
                <p className="text-[11px] font-black uppercase tracking-[0.18em]">
                  Preview
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-4 w-3/4 border-2 border-black bg-role-panel" />
                  <div className="h-3 border-2 border-black bg-role-paper" />
                  <div className="h-3 border-2 border-black bg-role-paper" />
                  <div className="h-10 border-2 border-black bg-role-paper" />
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4">
              <Link to="/builder">
                <BrutalButton>Open Builder</BrutalButton>
              </Link>

              <Link to="/templates">
                <BrutalButton variant="ghost">See Templates</BrutalButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
