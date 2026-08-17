import React from 'react';
import { cn } from '../../lib.js';

const variants = {
  default: 'bg-slate-950 text-white hover:bg-slate-800',
  outline: 'border border-slate-200 bg-white text-slate-950 hover:bg-slate-100',
  ghost: 'bg-transparent hover:bg-slate-100',
};

export function Button({ className, variant = 'default', disabled, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        variants[variant] || variants.default,
        className,
      )}
      disabled={disabled}
      {...props}
    />
  );
}
