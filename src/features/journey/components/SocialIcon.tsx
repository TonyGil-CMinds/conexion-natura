const icons: Record<string, string> = {
  Instagram: 'ig',
  Facebook: 'fb',
  LinkedIn: 'ln',
  YouTube: 'yt',
};

export function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  if (icons[name]) {
    return <span aria-hidden="true" style={{ display: 'inline-block', width: size, height: size,
      background: 'currentColor', mask: 'url(/icons/icon-social-' + icons[name] + '.svg) center / contain no-repeat' }} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {name === 'Spotify' ? <path fillRule="evenodd" d="M12 0a12 12 0 1 1 0 24 12 12 0 0 1 0-24Zm-7 7a1.1 1.1 0 1 0 .7 2.1c4-1.2 9.3-.9 12.8 1.1a1.1 1.1 0 1 0 1.1-1.9C15.6 6 9.6 5.6 5 7Zm.9 4a.94.94 0 0 0 .6 1.8c3.8-1.1 7.8-.7 10.7 1.1a.94.94 0 1 0 1-1.6c-3.4-2.1-7.9-2.6-12.3-1.3Zm.7 3.7a.78.78 0 1 0 .4 1.5c3.5-.8 6.3-.7 8.9.9a.78.78 0 0 0 .8-1.34c-2.9-1.8-6.3-2.02-10.1-1.06Z" /> :
        <>
          <circle cx="12" cy="9.6" r="2.5" />
          <path d="M9.1 15c0-2.9 5.8-2.9 5.8 0 0 2-.5 6-1.2 7.6-.5 1.2-2.9 1.2-3.4 0C9.6 21 9.1 17 9.1 15Z" />
          <path d="M7.2 19.8a10 10 0 1 1 9.6 0M7 15a6.5 6.5 0 1 1 10 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        </>}
    </svg>
  );
}
