export function Icon({
  name,
  className = "",
  size = 20,
  fill = false,
}: {
  name: string;
  className?: string;
  size?: number;
  fill?: boolean;
}) {
  return (
    <span
      className={`material-symbols-outlined ${fill ? "icon-fill" : ""} ${className}`}
      style={{ fontSize: `${size}px` }}
      aria-hidden
    >
      {name}
    </span>
  );
}
