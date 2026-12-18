import { useCopyState } from "../utils/clipboard";

export default function ProjectCard({ project, onInspect }) {
  const { copiedId, copyText } = useCopyState();
  const isVerified = project.statusTone === "verified";

  return (
    <article className="border border-line bg-surface transition-colors hover:border-muted/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-elevated px-4 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="text-accent">{project.tag}</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{project.period}</span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[11px] ${
            isVerified
              ? "border-verified/40 bg-verified/10 text-verified"
              : "border-accent/40 bg-accent-soft text-accent"
          }`}
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isVerified ? "bg-verified" : "bg-accent"
            }`}
            aria-hidden="true"
          />
          {project.statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-6">
          <div>
            <h3 className="font-mono text-lg font-semibold tracking-tight text-text">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text/90">
              {project.summary}
            </p>
            <ul className="mt-3.5 space-y-1.5 text-[13.5px] leading-relaxed text-muted">
              {project.highlights.map((item) => (
                <li key={item.slice(0, 32)} className="flex gap-2">
                  <span className="font-mono text-accent select-none" aria-hidden="true">
                    ›
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 space-y-3.5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-accent bg-accent-soft px-3 py-1 font-mono text-xs text-accent no-underline transition-colors hover:bg-accent hover:text-bg"
                >
                  github repo ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="cursor-pointer border border-line bg-surface-elevated px-3 py-1 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
              >
                architecture &amp; boundaries
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col border-t border-line bg-bg lg:col-span-6 lg:border-t-0 lg:border-l">
          <div className="border-b border-line px-4 py-2 font-mono text-[11px] text-muted">
            {project.terminalTitle}
          </div>

          <div className="flex-1 space-y-4 p-4 sm:p-5 font-mono text-xs">
            <div>
              <div className="mb-2 text-[11px] uppercase tracking-wider text-muted">
                dataflow
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.pipeline.map((node, index) => (
                  <div key={node} className="flex items-center gap-1.5">
                    <span className="border border-line bg-surface px-2 py-0.5 text-[11px] text-text">
                      {node}
                    </span>
                    {index < project.pipeline.length - 1 && (
                      <span className="text-accent" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-[11px] uppercase tracking-wider text-muted">
                verified commands
              </div>
              <div className="space-y-2.5">
                {project.commands.map((entry, idx) => {
                  const copyKey = `${project.id}-${idx}`;
                  return (
                    <div
                      key={entry.cmd}
                      className="border border-line bg-surface p-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <code className="block min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere] text-[11.5px] leading-relaxed text-text">
                          <span className="text-accent select-none">$ </span>
                          {entry.cmd}
                        </code>
                        <button
                          type="button"
                          onClick={() => copyText(entry.cmd, copyKey)}
                          className="shrink-0 cursor-pointer border border-line bg-surface-elevated px-1.5 py-0.5 text-[10px] text-muted transition-colors hover:border-accent hover:text-text"
                        >
                          {copiedId === copyKey ? "copied" : "copy"}
                        </button>
                      </div>
                      {entry.comment && (
                        <div className="mt-1 text-[11px] text-muted">
                          {entry.comment}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
