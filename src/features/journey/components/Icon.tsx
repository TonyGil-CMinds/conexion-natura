const paths = {
  collapse: 'M10 14 3 21m7-2v-5H5m9-4 7-7m-7 2v5h5',
  prev: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7 7-7-7 7-7',
  external: 'M5 19 19 5M6 5h13v13',
  plus: 'M4 12h16M12 4v16',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M3 8h18M3 16h18',
  gallery: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20Z',
  play: 'M6 4v16l14-8Z',
  pause: 'M6 4h3v16H6zM15 4h3v16h-3z',
  wave: 'M2 10v4m5-8v12m5-16v20m5-15v10m5-7v4',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 0 1 0 6M19.5 6a8 8 0 0 1 0 12',
  muted: 'M4 9h4l5-4v14l-5-4H4zM16 9.5l5 5M21 9.5l-5 5',
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
      fill={name === 'play' || name === 'pause' ? 'currentColor' : 'none'}>
      <path d={paths[name]} />
    </svg>
  );
}
