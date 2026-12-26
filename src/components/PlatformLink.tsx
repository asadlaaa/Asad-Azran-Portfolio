type PlatformLinkProps = { href: string; label: string };

function PlatformLink({ href, label }: PlatformLinkProps) {
  const host = new URL(href).hostname;
  const platform = host.includes('instagram') ? 'Instagram'
    : host.includes('tiktok') ? 'TikTok'
      : host.includes('youtube') ? 'YouTube' : 'LinkedIn';
  const description = (label.toLowerCase().includes(platform.toLowerCase())
    ? label : label + ' on ' + platform) + ' (opens in a new tab)';

  return (
    <a className="platform-link" href={href} target="_blank" rel="noreferrer"
      aria-label={description} title={description} data-platform={platform}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        {platform === 'Instagram' && <>
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17.5" cy="6.6" r="1.05" fill="currentColor" />
        </>}
        {platform === 'YouTube' && <>
          <path d="M21.6 7.1a2.8 2.8 0 0 0-2-2C17.8 4.6 12 4.6 12 4.6s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.9 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.9ZM10 8.5l6 3.5-6 3.5Z" fill="currentColor" fillRule="evenodd" />
        </>}
        {platform === 'TikTok' && <path fill="currentColor" d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.63 3.17-6.01 3.21-1.46.08-2.92-.32-4.16-1.06-2.05-1.21-3.49-3.42-3.7-5.8-.02-.5-.03-1-.01-1.49.18-1.93 1.13-3.78 2.61-5.04 1.68-1.46 4.03-2.16 6.23-1.75.02 1.48-.04 2.96-.04 4.44-1.01-.33-2.19-.24-3.07.37-.64.42-1.12 1.06-1.37 1.77-.21.51-.15 1.07-.14 1.61.23 1.64 1.81 3.02 3.49 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />}
        {platform === 'LinkedIn' && <>
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7.3" cy="7.5" r="1.25" fill="currentColor" />
          <path d="M7.3 10.5v6.8m4.4 0v-6.8m0 3c0-3.6 5-3.9 5 .1v3.7" stroke="currentColor" strokeWidth="2" />
        </>}
      </svg>
    </a>
  );
}

export default PlatformLink;
