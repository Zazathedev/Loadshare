export function Mark({ className = "mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 72" aria-hidden="true">
      <circle className="mark-ring" cx="36" cy="36" r="28" />
      <path className="mark-arc" d="M16 46C24 22 42 16 56 28" />
      <circle className="mark-node" cx="56" cy="28" r="3.2" />
      <path className="mark-cab" d="M18 48h14l4-7h9v9" />
    </svg>
  );
}
