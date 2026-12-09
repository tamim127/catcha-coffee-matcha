/** Decorative organic matcha-green swirl used between sections (purely visual, aria-hidden). */
export function Wave({
  className,
  flip = false,
  color = '#789b43',
  variant = 'top',
}: {
  className?: string;
  flip?: boolean;
  color?: string;
  variant?: 'top' | 'bottom';
}) {
  const d =
    variant === 'top'
      ? 'M0,60 C180,10 320,110 520,60 C720,10 860,100 1080,50 C1230,20 1320,40 1440,30 L1440,120 L0,120 Z'
      : 'M0,30 C200,90 360,0 560,40 C760,80 900,10 1120,50 C1260,75 1360,30 1440,50 L1440,0 L0,0 Z';
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <path d={d} fill={color} data-wave />
    </svg>
  );
}
