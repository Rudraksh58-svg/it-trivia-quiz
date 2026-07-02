// Small inline-SVG icon set so the app has zero external icon-font
// dependency. Each icon is a simple 24x24 stroke glyph.
const PATHS = {
  terminal: 'M4 5h16v14H4z M7 9l3 3-3 3 M12 15h5',
  network: 'M12 3v4 M5 21v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4 M5 21h.01 M12 21h.01 M19 21h.01 M9 7h6v4H9z',
  lock: 'M6 11h12v9H6z M9 11V7a3 3 0 0 1 6 0v4',
  database: 'M12 6c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3z M4 3v14c0 1.7 3.6 3 8 3s8-1.3 8-3V3 M4 10c0 1.7 3.6 3 8 3s8-1.3 8-3',
  cloud: 'M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4 4 0 0 1-1 8H7z',
  code: 'M9 18l-6-6 6-6 M15 6l6 6-6 6',
  help: 'M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-1 .4-1.4 1-1.4 2.2 M12 17h.01 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  clock: 'M12 7v5l3 2 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  chart: 'M4 20h16 M7 20v-6 M12 20V8 M17 20v-10',
  play: 'M6 4l14 8-14 8V4z',
  arrowRight: 'M5 12h14 M13 6l6 6-6 6',
  refresh: 'M3 11a9 9 0 0 1 15.3-5.3L21 8 M21 13a9 9 0 0 1-15.3 5.3L3 16 M21 4v4h-4 M3 20v-4h4',
  share: 'M6 12a3 3 0 1 0 0-.001M18 5a3 3 0 1 0 0-.001M18 19a3 3 0 1 0 0-.001 M8.6 13.5l6.8 3.9 M15.4 6.6l-6.8 3.9',
  loader: 'M12 2v4 M12 18v4 M4.9 4.9l2.9 2.9 M16.2 16.2l2.9 2.9 M2 12h4 M18 12h4 M4.9 19.1l2.9-2.9 M16.2 7.8l2.9-2.9',
  signal: 'M4 20h.01 M9 20v-4 M14 20V12 M19 20V6',
  volume: 'M5 9v6h4l5 4V5L9 9H5z M16.5 9.5a4 4 0 0 1 0 5',
  volumeOff: 'M5 9v6h4l5 4V5L9 9H5z M16 9l5 6 M21 9l-5 6',
  trophy: 'M8 21h8 M12 17v4 M7 4h10v4a5 5 0 0 1-10 0V4z M7 5H4a3 3 0 0 0 3 5 M17 5h3a3 3 0 0 1-3 5',
  check: 'M5 13l4 4 10-10',
  x: 'M6 6l12 12 M18 6L6 18',
}

export default function Icon({ name, size = 16, className = '', strokeWidth = 2 }) {
  const d = PATHS[name]
  if (!d) return null
  return (
    <svg
      className={`icon icon-${name} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
