import React from 'react';
import { CalendarPlus, ArrowUpRight, RotateCcw } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/worldEvents';
import { WorldEvent } from '../types/events';
import {
  downloadEventIcs,
  formatEventDate,
  getCountdown,
  pad2,
} from '../utils/time';
import { EventImage } from './EventImage';

interface HeroSpotlightProps {
  event: WorldEvent;
  nowMs: number;
  useUtc: boolean;
  isPinned: boolean;
  onClearPin: () => void;
  onInspect: (event: WorldEvent) => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  event,
  nowMs,
  useUtc,
  isPinned,
  onClearPin,
  onInspect,
}) => {
  const countdown = getCountdown(event.dateUtc, nowMs);

  const units = [
    { value: String(countdown.days), label: 'Días' },
    { value: pad2(countdown.hours), label: 'Horas' },
    { value: pad2(countdown.minutes), label: 'Minutos' },
    { value: pad2(countdown.seconds), label: 'Segundos' },
  ];

  return (
    <section
      id="proximo"
      aria-labelledby="hero-event-title"
      className="mx-auto max-w-[1200px] px-4 pt-8 pb-6 sm:px-6"
    >
      <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-800 bg-[#0E131D] lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-2 font-mono">
                <span className="text-amber-400 font-medium">
                  {isPinned ? 'Suceso fijado' : 'Próximo suceso'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{CATEGORY_LABELS[event.category]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatEventDate(event.dateUtc, useUtc)}
                </span>
              </div>

              {isPinned && (
                <button
                  type="button"
                  onClick={onClearPin}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Volver al más próximo</span>
                </button>
              )}
            </div>

            <h1
              id="hero-event-title"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl [text-wrap:balance]"
            >
              {event.title}
            </h1>

            <p className="mt-2 text-base font-medium text-slate-300">
              {event.subtitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
              {event.description}
            </p>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Tiempo restante exacto
              </span>
              <span className="text-xs font-mono text-slate-400 truncate max-w-[260px]">
                {event.region}
              </span>
            </div>

            {countdown.isPast ? (
              <p className="mt-4 font-mono text-2xl font-bold text-emerald-400">
                Este suceso ya se ha producido
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-lg border border-slate-800/90 bg-[#07090E] px-3 py-3 sm:px-4 sm:py-4"
                  >
                    <div className="font-mono text-2xl font-bold tracking-tight text-slate-50 tabular-nums sm:text-4xl">
                      {unit.value}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-400">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInspect(event)}
                className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Ver ficha de observación</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => downloadEventIcs(event)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                <span>Guardar en calendario</span>
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[260px] border-t border-slate-800 lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
          <EventImage
            imageUrl={event.imageUrl}
            alt={event.title}
            category={event.category}
            className="lg:h-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/35 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="grid grid-cols-3 gap-4 border-t border-slate-700/70 pt-4">
              {event.telemetry.slice(0, 3).map((spec) => (
                <div key={spec.label} className="min-w-0">
                  <div className="truncate text-[11px] font-mono text-slate-400">
                    {spec.label}
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1 font-mono text-sm font-semibold text-slate-100 tabular-nums sm:text-base">
                    <span className="truncate">{spec.value}</span>
                    {spec.unit && (
                      <span className="text-[11px] font-normal text-slate-400 shrink-0">
                        {spec.unit}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
