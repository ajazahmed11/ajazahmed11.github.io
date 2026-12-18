import { useEffect } from "react";
import { useCopyState } from "../utils/clipboard";

function DetailList({ title, items, tone = "default" }) {
  if (!items || items.length === 0) return null;
  const bulletColor =
    tone === "verified"
      ? "text-verified"
      : tone === "warn"
        ? "text-warn"
        : "text-accent";

  return (
    <div>
      <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
        {title}
      </h4>
      <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-text/90">
        {items.map((item) => (
          <li key={item.slice(0, 32)} className="flex gap-2">
            <span className={`font-mono select-none ${bulletColor}`} aria-hidden="true">
              ›
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DetailModal({ modalState, onClose }) {
  const { copiedId, copyText } = useCopyState();

  useEffect(() => {
    if (!modalState) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalState, onClose]);

  if (!modalState) return null;

  const isProject = modalState.kind === "project";
  const item = modalState.data;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-elevated px-5 py-3">
          <div className="font-mono text-[11px] text-accent">
            {isProject ? item.tag : `${item.date} · ${item.category}`}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-text"
          >
            [esc] close
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          <div>
            <h3
              id="detail-modal-title"
              className="font-mono text-lg font-semibold text-text sm:text-xl"
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {isProject ? item.details?.problem : item.summary}
            </p>
          </div>

          {isProject && item.pipeline && (
            <div>
              <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                pipeline flow
              </h4>
              <div className="flex flex-wrap items-center gap-1.5 border border-line bg-bg p-3 font-mono text-[11px]">
                {item.pipeline.map((node, i) => (
                  <span key={node} className="flex items-center gap-1.5">
                    <span className="border border-line bg-surface px-2 py-0.5 text-text">
                      {node}
                    </span>
                    {i < item.pipeline.length - 1 && (
                      <span className="text-accent" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {isProject ? (
            <>
              <DetailList
                title="architecture & implementation"
                items={item.details?.architectureNotes}
              />
              <DetailList
                title="verified output & test evidence"
                items={item.details?.verificationEvidence}
                tone="verified"
              />
              <DetailList
                title="documented limitations & trust boundaries"
                items={item.details?.trustBoundaries}
                tone="warn"
              />
            </>
          ) : (
            <>
              <div className="border border-line bg-bg px-3.5 py-2 font-mono text-xs text-muted">
                <span className="text-accent">scope:</span> {item.target} ·{" "}
                <span className="text-verified">{item.mitreOrControl}</span>
              </div>
              <DetailList title="investigation & root cause" items={item.takeaways} />
              {item.commandSnippet && (
                <div>
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
                    <span>commands &amp; telemetry</span>
                    <button
                      type="button"
                      onClick={() => copyText(item.commandSnippet, `note-${item.id}`)}
                      className="cursor-pointer border border-line bg-surface-elevated px-2 py-0.5 text-[10px] text-muted hover:border-accent hover:text-text"
                    >
                      {copiedId === `note-${item.id}` ? "copied" : "copy snippet"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto border border-line bg-bg p-3.5 font-mono text-xs text-text">
                    {item.commandSnippet}
                  </pre>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-elevated px-5 py-3">
          <div className="flex flex-wrap gap-1.5">
            {(isProject ? item.stack : [item.category, item.date]).map((tag) => (
              <span
                key={tag}
                className="border border-line bg-bg px-2 py-0.5 font-mono text-[10px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {isProject && item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-accent bg-accent-soft px-3 py-1 font-mono text-xs text-accent no-underline transition-colors hover:bg-accent hover:text-bg"
            >
              open on github ↗
            </a>
          )}
          {!isProject && item.sourceUrl && (
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-accent bg-accent-soft px-3 py-1 font-mono text-xs text-accent no-underline transition-colors hover:bg-accent hover:text-bg"
            >
              view full markdown on github ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
