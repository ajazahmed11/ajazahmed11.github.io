import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "../context/themeContext";
import { flagshipProjects, secondarySystems } from "../data/projects";
import { fieldNotes } from "../data/notes";
import { navWorkspaces } from "../data/profile";

function CommandPaletteDialog({ onClose, onInspectProject, onInspectNote }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const { themeId, themes, setThemeId } = useTheme();

  const items = useMemo(() => {
    const entries = [
      ...navWorkspaces.map((ws) => ({
        id: `nav-${ws.id}`,
        group: "workspace",
        label: `Jump to [${ws.index}] ${ws.label}`,
        hint: `#${ws.id}`,
        run: () => {
          onClose();
          document.getElementById(ws.id)?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...flagshipProjects.map((p) => ({
        id: `proj-${p.id}`,
        group: "project",
        label: p.title,
        hint: p.statusLabel,
        run: () => {
          onClose();
          onInspectProject(p);
        },
      })),
      ...secondarySystems.map((s) => ({
        id: `sec-${s.id}`,
        group: "project",
        label: s.title,
        hint: s.tag,
        run: () => {
          onClose();
          onInspectProject(s);
        },
      })),
      ...fieldNotes.map((n) => ({
        id: `note-${n.id}`,
        group: "note",
        label: n.title,
        hint: n.date,
        run: () => {
          onClose();
          onInspectNote(n);
        },
      })),
      ...themes.map((t) => ({
        id: `theme-${t.id}`,
        group: "theme",
        label: `Theme: ${t.label}`,
        hint: t.id === themeId ? "active" : t.description,
        run: () => {
          setThemeId(t.id);
          onClose();
        },
      })),
      {
        id: "act-email",
        group: "contact",
        label: "Copy email (ajazahmed.c@gmail.com)",
        hint: "clipboard",
        run: () => {
          navigator.clipboard?.writeText("ajazahmed.c@gmail.com").catch(() => {});
          onClose();
        },
      },
      {
        id: "act-github",
        group: "contact",
        label: "Open GitHub (github.com/ajazahmed11)",
        hint: "external ↗",
        run: () => {
          window.open("https://github.com/ajazahmed11", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.label.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q) ||
        e.hint.toLowerCase().includes(q),
    );
  }, [query, themes, themeId, setThemeId, onClose, onInspectProject, onInspectNote]);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 10);
    return () => clearTimeout(timer);
  }, []);

  const boundedIndex = items.length ? Math.min(activeIndex, items.length - 1) : 0;

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0,
      );
    } else if (e.key === "Enter" && items[boundedIndex]) {
      e.preventDefault();
      items[boundedIndex].run();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center border-b border-line bg-surface-elevated px-3.5 py-2.5">
          <span className="mr-2 font-mono text-xs text-accent">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to project, lab note, or switch theme..."
            className="w-full bg-transparent font-mono text-xs text-text placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted"
          >
            esc
          </button>
        </div>

        <ul className="max-h-80 divide-y divide-line overflow-y-auto">
          {items.length === 0 && (
            <li className="px-4 py-6 text-center font-mono text-xs text-muted">
              No matching entries.
            </li>
          )}
          {items.map((item, idx) => {
            const selected = idx === boundedIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left font-mono text-xs transition-colors ${
                    selected
                      ? "bg-accent-soft text-text"
                      : "bg-transparent text-text/90 hover:bg-surface-elevated"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 border border-line bg-bg px-1.5 py-0.5 text-[10px] text-accent">
                      {item.group}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-muted">{item.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function CommandPalette({
  isOpen,
  onClose,
  onInspectProject,
  onInspectNote,
}) {
  if (!isOpen) return null;
  return (
    <CommandPaletteDialog
      onClose={onClose}
      onInspectProject={onInspectProject}
      onInspectNote={onInspectNote}
    />
  );
}
