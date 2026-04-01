interface PlatformIconProps {
  platform: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export const PlatformIcon: React.FC<PlatformIconProps> = ({
  platform,
  size = 'md',
  className = '',
}) => {
  const baseClass = `${sizeMap[size]} ${className}`;

  switch (platform.toLowerCase()) {
    case 'twitter':
    case 'x':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.694L2.306 21.75H-1v-3.308l7.227-8.26L-1.26 2.25h6.514l5.106 6.694L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="17" cy="7" r="1" fill="currentColor" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4V9.5c0-.978.155-1.5 1.5-1.5H16V3.375c-.381-.087-1.639-.125-2.5-.125-4.6 0-7.5 2.768-7.5 7.853V8z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.52-1.06-1.14-1.44-1.8-.38.64-.87 1.26-1.44 1.77-2.03 1.71-4.92 2.56-7.58 2.56-.08 0-.16 0-.24 0v-4.03c1.45.04 2.92.3 4.25.98.57.52 1.05 1.17 1.38 1.86.32-.67.78-1.31 1.3-1.78 1.46-1.33 2.64-3.52 2.62-5.96zM19.54 9.96c.44-.02.88-.04 1.3.05v4.18c-.4-.05-.8-.1-1.3-.07-.66.05-1.33.3-1.8.75-.48.45-.74 1.18-.74 1.9 0 .72.26 1.44.75 1.89.47.44 1.14.7 1.8.75.5.03.9 0 1.3-.05v4.21c-.42.05-.86.07-1.3.05-2.15-.2-4.53-1.03-5.4-3.26-.87-2.22-.09-5.16 1.54-6.77 1.38-1.38 3.58-2.04 5.86-1.95zM8.95 13.4c-.57-.11-1.14-.16-1.74-.12-.59.04-1.2.2-1.77.46-1.15.52-2.12 1.57-2.64 2.96-.52 1.39-.54 3.05.02 4.42.56 1.37 1.61 2.38 2.77 2.85.57.23 1.18.39 1.77.43.59.05 1.16 0 1.74-.12v-4.12c-.48.05-.95.09-1.44.07-.49-.02-.97-.15-1.4-.37-.43-.22-.8-.56-1.02-1-.21-.44-.25-.93-.1-1.4.14-.47.42-.86.8-1.08.38-.22.85-.34 1.32-.36.49-.02.97.01 1.44.07v-4.21z" />
        </svg>
      );
    case 'bluesky':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M7.75 12.694c.343.434.826.962 1.372 1.468-.424.408-.82.81-1.372 1.468-.552-.658-.948-1.06-1.372-1.468.546-.506 1.03-1.034 1.372-1.468zm8.5 0c.343.434.826.962 1.372 1.468-.424.408-.82.81-1.372 1.468-.552-.658-.948-1.06-1.372-1.468.546-.506 1.03-1.034 1.372-1.468zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.5c-5.8 0-10.5-4.7-10.5-10.5S6.2 1.5 12 1.5s10.5 4.7 10.5 10.5-4.7 10.5-10.5 10.5z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg
          className={baseClass}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M9 12c0 1.657 1.343 3 3 3s3-1.343 3-3-1.343-3-3-3-3 1.343-3 3z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg
          className={baseClass}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      );
  }
};
