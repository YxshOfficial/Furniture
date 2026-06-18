import { Star } from 'lucide-react';
import { cn } from '@/utils/format';

// Star rating display (rounds to nearest whole star).
export default function Rating({ value = 0, size = 16, className, showValue = false }) {
  const full = Math.round(value);
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <span className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={
              i < full ? 'fill-clay-400 text-clay-400' : 'text-charcoal/20 dark:text-sand-100/25'
            }
          />
        ))}
      </span>
      {showValue && (
        <span className="text-sm font-medium text-charcoal/60 dark:text-sand-100/60">
          {value.toFixed(1)}
        </span>
      )}
    </span>
  );
}
