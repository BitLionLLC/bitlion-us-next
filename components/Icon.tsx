import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

/**
 * Renders a Font Awesome icon definition as inline SVG. Purely presentational
 * — every icon sits next to a link whose text already says where it goes — so
 * it is hidden from assistive technology.
 */
export default function Icon({
  icon,
  color,
  size = 16,
}: {
  icon: IconDefinition;
  color: string;
  size?: number;
}) {
  const [width, height, , , path] = icon.icon;
  // A few glyphs ship as a two-tone pair; the last entry is the primary shape.
  const d = Array.isArray(path) ? path[path.length - 1] : path;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width={size}
      height={size}
      fill={color}
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}
