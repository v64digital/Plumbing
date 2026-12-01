import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { navigate } from '../../utils/router';

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
  replace?: boolean;
  className?: string;
}

export function Link({ to, children, replace = false, className = '', onClick, ...rest }: LinkProps) {
  const isExternal = to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:') || to.startsWith('https://wa.me');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (isExternal) return; 
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to, replace);
  };

  return (
    <a
      href={to}
      className={className}
      onClick={handleClick}
      rel={isExternal && to.startsWith('http') ? 'noopener noreferrer' : undefined}
      target={isExternal && to.startsWith('http') ? '_blank' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}
