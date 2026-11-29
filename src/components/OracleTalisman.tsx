import { cn } from '../lib/utils';

interface OracleTalismanProps {
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  className?: string;
}

export default function OracleTalisman({
  size = 'lg',
  pulse = false,
  className,
}: OracleTalismanProps) {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'md'
        ? 'w-14 h-14'
        : 'w-18 h-18';

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center select-none',
        dimensions,
        className
      )}
    >
      {/* Subtle matte sandstone halo */}
      <div
        className={cn(
          'absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(200,162,106,0.14)_0%,transparent_72%)]',
          pulse && 'animate-pulse'
        )}
      />

      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full text-[#C8A26A]"
      >
        {/* Outer quiet ticks */}
        <g stroke="currentColor" strokeOpacity="0.45" strokeLinecap="round">
          <line x1="60" y1="6" x2="60" y2="12" strokeWidth="1.2" />
          <line x1="60" y1="108" x2="60" y2="114" strokeWidth="1.2" />
          <line x1="6" y1="60" x2="12" y2="60" strokeWidth="1.2" />
          <line x1="108" y1="60" x2="114" y2="60" strokeWidth="1.2" />
        </g>

        {/* Concentric rings */}
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.35"
          strokeDasharray="2 4"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />

        {/* Minimal classical columns */}
        <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <polygon points="60,33 35,47 85,47" fill="currentColor" fillOpacity="0.1" />
          <line x1="34" y1="50" x2="86" y2="50" strokeWidth="1.5" />
          <line x1="41" y1="52" x2="41" y2="79" strokeWidth="1.8" />
          <line x1="54" y1="52" x2="54" y2="79" strokeWidth="1.5" />
          <line x1="66" y1="52" x2="66" y2="79" strokeWidth="1.5" />
          <line x1="79" y1="52" x2="79" y2="79" strokeWidth="1.8" />
          <line x1="35" y1="81" x2="85" y2="81" strokeWidth="1.5" />
          <line x1="31" y1="85" x2="89" y2="85" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
