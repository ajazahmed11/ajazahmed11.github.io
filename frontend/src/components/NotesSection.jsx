import { fieldNotes } from "../data/notes";
import SectionHeader from "./SectionHeader";

export default function NotesSection({ onInspectNote }) {
  return (
    <section
      id="notes"
      className="mx-auto max-w-[1040px] border-t border-line px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        index="02"
        label="field notes"
        title="Incident triage & host change logs"
        subtitle="Condensed logs directly from wazuh-siem-lab and linux-host-hardening showing root causes, telemetry, and mitigation steps."
      />

      <div className="divide-y divide-line border border-line bg-surface">
        {fieldNotes.map((note) => (
          <div
            key={note.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4 transition-colors hover:bg-surface-elevated/60"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="text-muted">{note.date}</span>
                <span className="border border-line bg-bg px-1.5 py-0.5 text-accent">
                  {note.category}
                </span>
                <span className="text-muted">{note.mitreOrControl}</span>
              </div>
              <h3 className="font-mono text-sm font-medium text-text sm:text-[15px]">
                {note.title}
              </h3>
              <p className="text-[13px] text-muted">{note.summary}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2 pt-1 sm:pt-0">
              <button
                type="button"
                onClick={() => onInspectNote(note)}
                className="cursor-pointer border border-line bg-bg px-3 py-1 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
              >
                read log
              </button>
              <a
                href={note.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${note.title} markdown on GitHub`}
                className="border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted no-underline transition-colors hover:border-accent hover:text-accent"
              >
                md ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
