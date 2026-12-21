import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'light';
type ButtonSize = 'md' | 'sm';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'mv-btn-grad bg-mv-action text-mv-on-action',
  secondary:
    'bg-white text-mv-text border-mv-border-strong hover:border-mv-action/50',
  light:
    'bg-mv-on-brand text-mv-on-brand-text hover:bg-mv-on-brand-hover',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[50px] px-8 text-base font-semibold sm:min-h-[52px]',
  sm: 'min-h-9 px-4 text-xs',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  external,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-3xl border border-transparent font-medium leading-none whitespace-nowrap transition-all duration-200 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--mv-color-focus-ring)]',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
