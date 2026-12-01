import type { SVGProps } from 'react';

export type IconName =
  | 'home'
  | 'phone'
  | 'whatsapp'
  | 'quote'
  | 'services'
  | 'wrench'
  | 'tap'
  | 'pipe'
  | 'droplet'
  | 'drain'
  | 'radiator'
  | 'shower'
  | 'cylinder'
  | 'menu'
  | 'close'
  | 'chevron-right'
  | 'chevron-down'
  | 'check'
  | 'arrow-right'
  | 'location'
  | 'calendar'
  | 'mail'
  | 'info'
  | 'star'
  | 'user'
  | 'clipboard'
  | 'shield'
  | 'clock'
  | 'search';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number | string;
  decorative?: boolean;
  title?: string;
}

const paths: Record<IconName, import("react").ReactNode> = {
  home: (
    <>
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="none" />
    </>
  ),
  quote: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </>
  ),
  services: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </>
  ),
  tap: (
    <>
      <path d="M12 2v6" />
      <path d="M8 8h8" />
      <path d="M6 14a6 6 0 0 0 12 0" />
      <path d="M12 20v2" />
    </>
  ),
  pipe: (
    <>
      <path d="M4 12h16" />
      <path d="M4 8h4v8H4z" />
      <path d="M16 8h4v8h-4z" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </>
  ),
  drain: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </>
  ),
  radiator: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <line x1="7" y1="6" x2="7" y2="18" />
      <line x1="12" y1="6" x2="12" y2="18" />
      <line x1="17" y1="6" x2="17" y2="18" />
    </>
  ),
  shower: (
    <>
      <path d="M4 12h16" />
      <path d="M12 4v4" />
      <circle cx="12" cy="16" r="2" />
      <path d="M8 20h.01" />
      <path d="M16 20h.01" />
      <path d="M10 22h.01" />
      <path d="M14 22h.01" />
    </>
  ),
  cylinder: (
    <>
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
    </>
  ),
  menu: (
    <>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </>
  ),
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  'chevron-right': (
    <>
      <polyline points="9 18 15 12 9 6" />
    </>
  ),
  'chevron-down': (
    <>
      <polyline points="6 9 12 15 18 9" />
    </>
  ),
  check: (
    <>
      <polyline points="20 6 9 17 4 12" />
    </>
  ),
  'arrow-right': (
    <>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </>
  ),
  location: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
  mail: (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </>
  ),
  star: (
    <>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </>
  ),
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  clipboard: (
    <>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  decorative = true,
  title,
  className = '',
  ...rest
}: IconProps) {
  const content = paths[name];
  if (!content) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon icon-${name} ${className}`}
      aria-hidden={decorative && !title ? true : undefined}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {content}
    </svg>
  );
}

type BrandProps = SVGProps<SVGSVGElement> & { size?: number | string };
const brandBase = (size: number | string, color: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: color,
  'aria-hidden': true as const,
});


export function IconTikTok({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#010101')} {...p}><path d="M19.6 8.1a7.3 7.3 0 0 1-4.5-1.5v7.1a6.2 6.2 0 1 1-5.4-6.1v3.2a3.1 3.1 0 1 0 2.2 3V2.5h3.2c.2 2 1.8 3.6 4.5 3.8v1.8z"/></svg>; }
export function IconFacebook({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#1877F2')} {...p}><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z"/></svg>; }
export function IconYouTube({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#FF0033')} {...p}><path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9zM9.8 15.7V8.3l6.3 3.7-6.3 3.7z"/></svg>; }
export function IconInstagram({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#E4405F')} {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#E4405F"/><circle cx="17.4" cy="6.6" r="1.2" fill="#fff"/></svg>; }
export function IconLinkedIn({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#0A66C2')} {...p}><path d="M5.2 8.6A2.1 2.1 0 1 0 5.2 4.4a2.1 2.1 0 0 0 0 4.2zM3.4 10h3.6v10.5H3.4zM9.2 10h3.4v1.4h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.1 2.3 4.1 5.2v5.7h-3.6v-5.1c0-1.2 0-2.8-1.8-2.8s-2 1.3-2 2.7v5.2H9.2z"/></svg>; }
export function IconX({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#111111')} {...p}><path d="M4 4l16 16M20 4 4 20"/><path d="M4 4h4l12 16h-4z" fill="#111111"/></svg>; }
export function IconPinterest({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#BD081C')} {...p}><path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.4s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.9.8 2.4.1.2.2.3.1.5l-.3 1c-.1.3-.3.4-.6.3-1.3-.6-2.1-2.4-2.1-3.9 0-3.2 2.3-6.2 6.7-6.2 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.4-5.2 6.4-1 0-2-.5-2.4-1.1l-.7 2.7c-.3 1-.9 1.9-1.3 2.6A10 10 0 1 0 12 2z"/></svg>; }
export function IconThreads({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#111111')} {...p}><path d="M17.7 2.5c-1.5-.6-3.2-.9-5.7-.9-5.9 0-9.4 3.8-9.4 9.7 0 6 3.6 9.6 9.3 9.6 4.5 0 7.4-2.5 8.1-6.4.4-2.2-.1-3.9-1.6-5.1-1.1-.9-2.7-1.3-4.7-1.2-1.2.1-2.4.4-3.2.8-.3.2-.5.4-.7.7-.2.4-.1.8.3 1l.4.2c.2.1.4 0 .6-.2.9-.6 2.3-1 3.7-1.1 2.3-.1 4.1.8 4.8 2.5.5 1.2.4 2.8-.2 4.5-.8 2.3-2.8 3.7-6.1 3.7-3.9 0-6.4-2.6-6.4-6.7 0-4.2 2.8-7.2 7.1-7.2 2.3 0 4 .7 5.2 2l1.5-1.3c-1.5-1.8-3.8-2.8-6.6-2.8-.9 0-1.7.1-2.4.2-4.9.8-7.8 4.3-7.8 9.9 0 5.6 3.4 9.1 8.8 9.1 4.5 0 7.8-2.3 8.9-6 .7-2.4.5-4.7-.5-6.4-1-1.8-2.8-2.9-5.2-3.1-1.6-.1-3.1.2-4.3.8-.6.3-1.1.7-1.5 1.2-.2.3-.4.6-.5.9-.1.3 0 .6.2.8l.5.4c.3.2.6.2.9 0 .2-.2.4-.4.6-.6.7-.7 1.7-1.2 2.9-1.3 2.4-.2 4.4.8 5.1 2.6.6 1.4.5 3.1-.1 4.9-.9 2.7-3 4.3-6.2 4.3-4 0-6.7-2.6-6.7-6.6 0-4 2.7-6.9 6.5-6.9 2.1 0 3.7.7 4.8 1.8l1.4-1.5z"/></svg>; }
export function IconTelegram({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#229ED9')} {...p}><path d="M21.9 4.3 18.7 20c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.5 9.9-8.9c.4-.4-.1-.6-.6-.2L6.3 13.1 1 11.5c-1-.3-1-1 .2-1.5l19-7.3c.9-.3 1.6.2 1.7 1.6z"/></svg>; }
export function IconReddit({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#FF4500')} {...p}><path d="M22 11.5c0-1.4-1.1-2.5-2.5-2.5-.7 0-1.3.3-1.7.7-1.7-1.1-4-1.8-6.6-1.9l1.3-4.1 3 .7c0 1.1.9 2 2 2s2-.9 2-2-.9-2-2-2c-.8 0-1.5.5-1.8 1.1L12.8 4c-.2-.1-.5.1-.6.3l-1.5 4.7c-2.7.1-5.1.8-6.9 1.9A2.5 2.5 0 0 0 .5 14.2c0 .9.5 1.7 1.2 2.1-.1.4-.1.9 0 1.4.3 2.3 3.9 4 8.5 4s8.2-1.7 8.5-4c.1-.5.1-1 0-1.4.7-.4 1.2-1.2 1.2-2.1 0-.9-.5-1.8-1.3-2.3.2-.1.4-.3.4-.4zM7 14.5c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8-.8 1.8-1.8 1.8S7 15.5 7 14.5zm8.8 3.8c-1.1 1.1-3.7 1.2-4.8 1.2s-3.7-.1-4.8-1.2c-.2-.2-.2-.5 0-.7.2-.2.5-.2.7 0 .7.7 2.6 1 4.1 1s3.4-.3 4.1-1c.2-.2.5-.2.7 0 .2.2.2.5 0 .7zm-.8-2c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z"/></svg>; }
export function IconSnapchat({ size = 22, ...p }: BrandProps) { return <svg {...brandBase(size, '#FFFC00')} {...p}><path d="M12 2c-4.4 0-7.5 3.1-7.5 7.2 0 .8.1 1.6.3 2.3-.9 1.1-1.6 2.4-1.8 3.8-.1.7.6 1.2 1.2.8.6-.4 1.3-.6 2-.5.4 1.3 1.4 2.2 2.7 2.4.3.1.4.4.3.7-.2.5-.6.7-1.2.7-.7 0-1.3-.2-1.8-.6-.4-.3-.9 0-.8.5.3 1.2 1.5 2 3.1 2 .7 0 1.4-.2 1.9-.5.5.3 1.1.5 1.8.5 1.6 0 2.8-.8 3.1-2 .1-.5-.4-.8-.8-.5-.5.4-1.1.6-1.8.6-.6 0-1-.2-1.2-.7-.1-.3 0-.6.3-.7 1.3-.2 2.3-1.1 2.7-2.4.7-.1 1.4.1 2 .5.6.4 1.3-.1 1.2-.8-.2-1.4-.9-2.7-1.8-3.8.2-.7.3-1.5.3-2.3C19.5 5.1 16.4 2 12 2z" stroke="#111" strokeWidth=".6"/></svg>; }

