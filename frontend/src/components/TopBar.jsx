import { useTheme } from "../context/themeContext";
import { navWorkspaces, siteConfig } from "../data/profile";

export default function TopBar({ activeSection, onOpenPalette }) {
  const { activeTheme, cycleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-4 min-w-0">
          <a
            href="#top"
            className="font-mono text-xs font-medium tracking-tight text-text no-underline hover:text-accent transition-colors shrink-0"
          >
            <span className="text-accent">{siteConfig.promptHandle}</span>
            <span className="text-muted">:</span>
            <span>{siteConfig.promptPath}</span>
            <span className="text-muted">$</span>
          </a>

          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-1">
            {navWorkspaces.map((ws) => {
              const isActive = activeSection === ws.id;
              return (
                <a
                  key={ws.id}
                  href={`#${ws.id}`}
                  className={`border px-2 py-0.5 font-mono text-[11px] no-underline transition-colors ${
                    isActive
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-transparent text-muted hover:border-line hover:text-text"
                  }`}
                >
                  <span className="opacity-60">{ws.index}:</span>
                  {ws.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={cycleTheme}
            title="Cycle theme (press T)"
            className="flex cursor-pointer items-center gap-1.5 border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-text"
          >
            <span
              className="inline-block h-2 w-2 rounded-[1px]"
              style={{ backgroundColor: activeTheme.swatch }}
              aria-hidden="true"
            />
            <span className="hidden sm:inline text-muted">[T]</span>
            <span className="text-text">{activeTheme.label}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            title="Open quick menu (press / or Ctrl+K)"
            className="cursor-pointer border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-text"
          >
            <span className="text-accent">/</span>
            <span className="ml-1 hidden sm:inline">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
