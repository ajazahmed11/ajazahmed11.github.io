export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <div
      className={`animate-rise opacity-0 ${className}`.trim()}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
