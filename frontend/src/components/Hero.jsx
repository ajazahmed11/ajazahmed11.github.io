import { fastfetchRows, siteConfig } from "../data/profile";
import { useCopyState } from "../utils/clipboard";

export default function Hero() {
  const { copiedId, copyText } = useCopyState();

  return (
    <section id="top" className="mx-auto max-w-[1040px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
      <div className="mb-4 font-mono text-xs text-accent">
        {"// "}
        {siteConfig.roleTitle}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          <div>
            <h1 className="font-mono text-3xl font-bold tracking-tight text-text sm:text-5xl">
              {siteConfig.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-4 text-base font-medium text-text sm:text-[17px]">
              {siteConfig.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              {siteConfig.thesis}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href="#work"
              className="border border-accent bg-accent-soft px-3.5 py-1.5 font-mono text-xs font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-bg"
            >
              inspect work ↓
            </a>
            <a
              href="https://github.com/ajazahmed11"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-text no-underline transition-colors hover:border-accent hover:text-accent"
            >
              github ↗
            </a>
            <button
              type="button"
              onClick={() => copyText("ajazahmed.c@gmail.com", "hero-email")}
              className="cursor-pointer border border-line bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-text"
            >
              {copiedId === "hero-email" ? "copied: ajazahmed.c@gmail.com ✓" : "copy email"}
            </button>
          </div>
        </div>

        <aside
          aria-label="System summary"
          className="flex flex-col border border-line bg-surface lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-4 py-2 font-mono text-[11px] text-muted">
            <span>
              <span className="text-accent">{siteConfig.promptHandle}</span> · sysinfo
            </span>
            <span className="flex items-center gap-1.5 text-verified">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
              verified
            </span>
          </div>

          <div className="flex-1 p-4 sm:p-5 font-mono text-xs">
            <dl className="space-y-2.5">
              {fastfetchRows.map((row) => (
                <div key={row.key} className="grid grid-cols-[76px_1fr] gap-3 items-baseline">
                  <dt className="text-accent shrink-0">{row.key}</dt>
                  <dd
                    className={`break-words ${
                      row.highlight ? "text-verified font-medium" : "text-text/90"
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-t border-line bg-surface-elevated px-4 py-2 font-mono text-[11px] text-muted">
            <span>keys: </span>
            <span className="text-text">[1–4]</span> sections ·{" "}
            <span className="text-text">[T]</span> theme ·{" "}
            <span className="text-text">[/]</span> menu
          </div>
        </aside>
      </div>
    </section>
  );
}
