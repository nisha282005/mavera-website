import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'brand' | 'ok' | 'warn' | 'bad' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  brand: 'bg-mv-primary-soft text-mv-primary-soft-text border-mv-primary-soft-border',
  ok: 'bg-mv-success-soft text-mv-success border-mv-success/25',
  warn: 'bg-mv-warning-soft text-mv-warning border-mv-warning/25',
  bad: 'bg-mv-danger-soft text-mv-danger border-mv-danger/25',
  neutral: 'bg-mv-surface-2 text-mv-text-muted border-mv-border',
};

export default function Badge({ children, variant = 'brand', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ',
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
