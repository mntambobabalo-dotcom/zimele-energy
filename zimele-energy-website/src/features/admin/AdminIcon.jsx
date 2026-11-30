const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  truck:
    'M2 5h13v12H2z M15 9h4l3 4v4h-7 M5 19a2 2 0 1 1 4 0 2 2 0 0 1-4 0 M16 19a2 2 0 1 1 4 0 2 2 0 0 1-4 0',
  wallet: 'M3 6h17a2 2 0 0 1 2 2v11H3a1 1 0 0 1-1-1V6a3 3 0 0 1 3-3h13v3 M22 11h-6v4h6 M18 13h.1',
  users:
    'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M21 21v-2a4 4 0 0 0-3-4 M17 3a4 4 0 0 1 0 8',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10z M9 12l2 2 4-4',
  calendar: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16',
  folder: 'M3 5h7l2 3h9v11H3z',
  activity: 'M2 12h5l3-8 4 16 3-8h5',
  drop: 'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z',
  site: 'M3 21V10l6 3V7l6 4V3h5v18z M7 17h1 M12 17h1 M17 17h1',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  lock: 'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  arrow: 'M4 12h15 M13 6l6 6-6 6',
};

export default function AdminIcon({ name }) {
  return (
    <svg
      className="admin-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
