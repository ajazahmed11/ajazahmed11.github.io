import { siteConfig } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-3 px-4 py-5 font-mono text-[11px] text-muted sm:px-6">
        <span>
          <span className="text-accent">{siteConfig.promptHandle}</span> · {siteConfig.name} ·{" "}
          {year}
        </span>
        <span>Built with React, Vite &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
