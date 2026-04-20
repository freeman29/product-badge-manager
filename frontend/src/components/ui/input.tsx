import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-2xl border border-stone-300 bg-white/80 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-sand-500 focus:ring-2 focus:ring-sand-200',
        className,
      )}
      {...props}
    />
  );
}
