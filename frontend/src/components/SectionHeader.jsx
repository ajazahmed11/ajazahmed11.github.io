export default function SectionHeader({ index, label, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="font-mono text-xs text-accent">
        {"// "}
        {index} — {label}
      </div>
      <h2 className="mt-1.5 font-mono text-xl font-semibold tracking-tight text-text sm:text-2xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 max-w-2xl text-sm text-muted">{subtitle}</p>
      )}
    </div>
  );
}
