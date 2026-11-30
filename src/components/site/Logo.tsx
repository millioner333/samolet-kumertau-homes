export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="currentColor" opacity=".12" />
      <path d="M10 36 L54 18 L40 46 L32 38 L26 48 L24 36 Z" fill="currentColor" />
      <path d="M46 44h8M50 40v8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
