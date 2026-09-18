import type { CSSProperties, SVGProps } from 'react';

type BrandIconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

function BrandSvg({ size = '1em', className, path, viewBox = '0 0 24 24', ...rest }: BrandIconProps & { path: string }) {
  return (
    <svg
      className={['sue-icon', className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden
      {...rest}
    >
      <path d={path} />
    </svg>
  );
}

export function Alipay(props: BrandIconProps) {
  return (
    <BrandSvg
      {...props}
      path="M21.2 4.2H2.8A1.8 1.8 0 0 0 1 6v12a1.8 1.8 0 0 0 1.8 1.8h18.4A1.8 1.8 0 0 0 23 18V6a1.8 1.8 0 0 0-1.8-1.8m-7.6 11.4c-2.7 0-4.2-1.2-4.2-1.2l.4-1.7s1.5 1.1 3.6 1.1c1.4 0 2.3-.6 2.3-1.5 0-2.2-6.6-.7-6.6-4.8 0-2 1.8-3.6 4.5-3.6 2.3 0 3.6 1 3.6 1l-.4 1.6s-1.4-.9-3.1-.9c-1.4 0-2.2.6-2.2 1.4 0 2.2 6.6.6 6.6 4.8 0 2.2-1.9 3.8-4.5 3.8"
    />
  );
}

export function Wechat(props: BrandIconProps) {
  return (
    <BrandSvg
      {...props}
      path="M9.5 4C5.4 4 2 6.8 2 10.3c0 2 1.1 3.8 2.8 5l-.7 2.1 2.4-1.2c.9.3 1.9.4 2.9.4.3 0 .6 0 .9-.1A5.7 5.7 0 0 0 14 17.8c.3 0 .6 0 .9-.1 0 .2 0 .4-.1.6 0 3.1-3.2 5.6-7.1 5.6-1 0-2-.2-2.8-.5l-2.1 1.1.6-1.9C2.6 21.5 1.6 20 1.6 18.1 1.6 15.3 4 13 7.1 12.4 7.7 8.6 11.3 4 16.4 4 20.8 4 24.5 7 24.5 10.8c0 3.7-3.7 6.8-8.1 6.8-1.1 0-2.1-.2-3-.6-2.8.2-4.3-1.7-4.3-1.7S8.2 4 9.5 4"
    />
  );
}

export function Facebook(props: BrandIconProps) {
  return <BrandSvg {...props} path="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1" />;
}

export function Twitter(props: BrandIconProps) {
  return <BrandSvg {...props} path="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.4 22H3.2l7.3-8.3L1 2h6.4l4.4 5.8zm-1.1 18h1.7L6.3 3.9H4.5z" />;
}

export function Linkedin(props: BrandIconProps) {
  return (
    <BrandSvg
      {...props}
      path="M6.5 9H3.7v11.2h2.8zm.2-3.2A1.6 1.6 0 1 0 3.4 5.8a1.6 1.6 0 0 0 3.3 0M20.3 20.2h-2.8v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H10.8V9h2.7v1.5h.1c.4-.7 1.3-1.8 2.8-1.8 3 0 3.6 2 3.6 4.5z"
    />
  );
}

export function Youtube(props: BrandIconProps) {
  return (
    <BrandSvg
      {...props}
      path="M23 8.5a3.5 3.5 0 0 0-2.5-2.5C18.7 5.6 12 5.6 12 5.6s-6.7 0-8.5.4A3.5 3.5 0 0 0 1 8.5 36 36 0 0 0 .6 12a36 36 0 0 0 .4 3.5 3.5 3.5 0 0 0 2.5 2.5c1.8.4 8.5.4 8.5.4s6.7 0 8.5-.4a3.5 3.5 0 0 0 2.5-2.5A36 36 0 0 0 23.4 12 36 36 0 0 0 23 8.5M9.8 15.6V8.4L16.2 12z"
    />
  );
}
