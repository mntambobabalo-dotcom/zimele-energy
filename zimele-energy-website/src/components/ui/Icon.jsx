import paths from './iconPaths.json';

export default function Icon({ name, size = 24, className = '' }) {
  const icon = paths[name];
  if (!icon) return null;
  return (
    <svg
      className={`material-icon ${className}`}
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {icon.paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}
