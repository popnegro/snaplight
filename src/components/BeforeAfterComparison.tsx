import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface BeforeAfterComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  label?: string;
}

export function BeforeAfterComparison({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  label = 'Comparación ilustrativa: antes y después de iluminar la piscina',
}: BeforeAfterComparisonProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-900 select-none">
        {/* After image (base layer) */}
        <SmartImage
          src={afterImage}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before image (clipped left side) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SmartImage
            src={beforeImage}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Measured scrim labels */}
        <span className="pointer-events-none absolute top-4 left-4 bg-navy-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-sm">
          Sin iluminación
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-navy-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-sm">
          Con Snaplight
        </span>

        {/* Divider line & thumb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/95"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-navy-900 shadow-md flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Keyboard & touch accessible range control */}
        <label htmlFor="before-after-range" className="sr-only">
          {label}
        </label>
        <input
          id="before-after-range"
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <div className="flex items-center justify-between gap-4 text-xs text-ink-500">
        <span>Deslizá el control horizontal para comparar la escena nocturna.</span>
        <span className="tabular-nums shrink-0">{position}%</span>
      </div>
    </div>
  );
}
