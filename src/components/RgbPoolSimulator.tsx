import { useState } from 'react';
import { Sun } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { RGB_PRESETS } from '../utils/simulator';
import { SmartImage } from './SmartImage';

interface RgbPoolSimulatorProps {
  compact?: boolean;
}

export function RgbPoolSimulator({ compact = false }: RgbPoolSimulatorProps) {
  const [selectedId, setSelectedId] = useState(RGB_PRESETS[0].id);
  const [intensity, setIntensity] = useState(85);
  const [poolSurface, setPoolSurface] = useState<'material' | 'lona'>('material');

  const preset =
    RGB_PRESETS.find((item) => item.id === selectedId) ?? RGB_PRESETS[0];

  const poolImage =
    poolSurface === 'material' ? ASSETS.heroPoolNight : ASSETS.poolVinylLit;
  const brightness = 0.65 + (intensity / 100) * 0.45;
  const overlayOpacity = (intensity / 100) * 0.85;

  return (
    <div
      className={`bg-navy-900 text-white rounded-xl overflow-hidden border border-navy-700 ${
        compact ? 'flex flex-col' : 'grid grid-cols-1 lg:grid-cols-12'
      }`}
    >
      {/* Visual Pool Stage */}
      <div
        className={`relative bg-navy-950 overflow-hidden ${
          compact ? 'aspect-[16/10]' : 'lg:col-span-7 min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]'
        }`}
      >
        <div
          className="absolute inset-0 transition-[filter] duration-300"
          style={{
            filter: `hue-rotate(${preset.filterHue}deg) saturate(${preset.filterSaturate}) brightness(${brightness.toFixed(2)})`,
          }}
        >
          <SmartImage
            src={poolImage}
            alt={`Previsualización ilustrativa de piscina de ${poolSurface} iluminada en tono ${preset.name}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Blended underwater color cast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-color"
          style={{
            backgroundColor: preset.overlayColor,
            opacity: overlayOpacity,
          }}
        />

        {/* Subtle dark scrim for text legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent px-4 sm:px-5 pt-12 pb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-white">
              Modo activo: {preset.name}
            </p>
            <p className="text-[11px] text-ink-200">
              Simulación ilustrativa del control remoto RGB
            </p>
          </div>
          <span className="font-mono text-xs text-cyan-400 tabular-nums">
            Intensidad {intensity}%
          </span>
        </div>
      </div>

      {/* Interactive RGB Remote Controls */}
      <div
        className={`${
          compact ? 'p-4 sm:p-6' : 'lg:col-span-5 p-4 sm:p-6 lg:p-8'
        } flex flex-col justify-between gap-5 sm:gap-6`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-cyan-400">
                Control remoto RGB
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Probá el color en tu piscina
              </h3>
            </div>
          </div>

          <p className="text-sm text-ink-200 leading-relaxed">
            {preset.description}
          </p>

          {/* Pool type segmented switcher */}
          <div className="space-y-2">
            <span className="block text-xs text-ink-300">Tipo de piscina</span>
            <div
              role="group"
              aria-label="Seleccionar tipo de piscina para la simulación"
              className="grid grid-cols-2 sm:inline-flex p-1 bg-white/5 border border-white/10 rounded-lg gap-1"
            >
              <button
                type="button"
                onClick={() => setPoolSurface('material')}
                aria-pressed={poolSurface === 'material'}
                className={`px-3 min-h-[44px] sm:min-h-[40px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  poolSurface === 'material'
                    ? 'bg-white text-navy-900'
                    : 'text-ink-200 hover:text-white'
                }`}
              >
                Material / fibra
              </button>
              <button
                type="button"
                onClick={() => setPoolSurface('lona')}
                aria-pressed={poolSurface === 'lona'}
                className={`px-3 min-h-[44px] sm:min-h-[40px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  poolSurface === 'lona'
                    ? 'bg-white text-navy-900'
                    : 'text-ink-200 hover:text-white'
                }`}
              >
                Lona reforzada
              </button>
            </div>
          </div>

          {/* Color preset grid */}
          <div className="space-y-2.5">
            <span className="block text-xs text-ink-300">
              Elegí un color de referencia
            </span>
            <div
              role="group"
              aria-label="Colores del simulador RGB"
              className="grid grid-cols-2 gap-2"
            >
              {RGB_PRESETS.map((item) => {
                const active = item.id === preset.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer min-h-[44px] ${
                      active
                        ? 'bg-white text-navy-900 border-white'
                        : 'bg-white/5 text-ice-150 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/20"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Intensity slider */}
        <div className="space-y-2 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor={compact ? 'rgb-intensity-compact' : 'rgb-intensity-main'}
              className="inline-flex items-center gap-1.5 text-ink-200 font-medium"
            >
              <Sun className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              Intensidad luminosa
            </label>
            <span className="font-mono text-white tabular-nums">{intensity}%</span>
          </div>
          <input
            id={compact ? 'rgb-intensity-compact' : 'rgb-intensity-main'}
            type="range"
            min={25}
            max={100}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full h-11 accent-cyan-400 cursor-pointer"
          />
          <p className="text-[11px] text-ink-300 leading-relaxed">
            Referencia visual interactiva; los tonos y la proyección real dependen del agua, revestimiento y luz ambiente.
          </p>
        </div>
      </div>
    </div>
  );
}
