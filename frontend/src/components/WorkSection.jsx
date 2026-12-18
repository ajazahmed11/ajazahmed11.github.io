import { flagshipProjects, secondarySystems } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";

export default function WorkSection({ onInspectProject }) {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1040px] border-t border-line px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        index="01"
        label="selected work"
        title="Systems, pipelines & detection labs"
        subtitle="Each flagship project pairs a high-level summary with its actual module pipeline, verified commands, and documented limitations."
      />

      <div className="space-y-5">
        {flagshipProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onInspect={onInspectProject}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {secondarySystems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between border border-line bg-surface p-5 transition-colors hover:border-muted/60"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-accent">{item.tag}</span>
                <span className="text-muted">{item.period}</span>
              </div>
              <h3 className="mt-2 font-mono text-base font-semibold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onInspectProject(item)}
                className="cursor-pointer border border-line bg-surface-elevated px-3 py-1 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
              >
                inspect architecture
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
