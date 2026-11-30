export default function Arrow({ direction = 'right', ...props }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}
      {...props}
    >
      <path d="M3 12h17m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
