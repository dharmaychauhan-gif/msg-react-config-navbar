export default function MenuBadge({ label, className = "" }) {
  if (!label) return null;

  return (
    <span
      className={`rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold leading-none text-brand ${className}`}
    >
      {label}
    </span>
  );
}
