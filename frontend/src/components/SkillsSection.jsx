import { skillGroups } from "../data/skills";
import SectionHeader from "./SectionHeader";

export default function SkillsSection() {
  return (
    <section
      id="stack"
      className="mx-auto max-w-[1040px] border-t border-line px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        index="03"
        label="toolkit"
        title="Operational stack"
        subtitle="Tools, operating systems, and telemetry workflows actively used across labs and daily administration."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="flex flex-col border border-line bg-surface p-4"
          >
            <h3 className="border-b border-line pb-2 font-mono text-xs font-semibold uppercase tracking-wide text-accent">
              {group.title}
            </h3>
            <ul className="mt-3 space-y-1.5 font-mono text-xs text-text/90">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-muted select-none" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
