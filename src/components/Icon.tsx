/** A decorative icon from src/lib/icons.ts. In .astro files it renders to plain SVG, with no JavaScript. */
export default function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg className={className ? `icon ${className}` : 'icon'} viewBox="0 -960 960 960" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
