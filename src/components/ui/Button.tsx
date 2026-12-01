import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from './Link';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost' | 'urgent';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: boolean;
  children?: ReactNode;
  to?: string;
  className?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight = false,
  children,
  to,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size !== 'md' ? `btn-${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && !iconRight && <Icon name={icon} size={size === 'sm' ? 16 : 18} decorative />}
      {children}
      {icon && iconRight && <Icon name={icon} size={size === 'sm' ? 16 : 18} decorative />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
