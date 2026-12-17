import React from 'react';
import { Pin, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/worldEvents';
import { WorldEvent } from '../types/events';
import { formatEventDate, getCountdown, pad2 } from '../utils/time';
import { EventImage } from './EventImage';

interface EventCardProps {
  event: WorldEvent;
  nowMs: number;
  useUtc: boolean;
  isPinned: boolean;
  onPin: (id: string) => void;
  onInspect: (event: WorldEvent) => void;
  onDeleteCustom?: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  nowMs,
  useUtc,
  isPinned,
  onPin,
  onInspect,
  onDeleteCustom,
}) => {
  const countdown = getCountdown(event.dateUtc, nowMs);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0E131D] transition-colors hover:border-slate-700">
      <button
        type="button"
        onClick={() => onInspect(event)}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-[#07090E] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-400"
      >
        <EventImage
          imageUrl={event.imageUrl}
          alt={event.title}
          category={event.category}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E131D] via-transparent to-transparent opacity-80"
        />
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 font-mono text-xs text-slate-300">
          <span className="truncate">{event.region}</span>
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-amber-400">{CATEGORY_LABELS[event.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatEventDate(event.dateUtc, useUtc, false)}
            </span>
          </div>

          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-50">
            <button
              type="button"
              onClick={() => onInspect(event)}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              {event.title}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
            {event.subtitle}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-800/90 pt-4">
          {countdown.isPast ? (
            <div className="font-mono text-sm font-semibold text-emerald-400">
              Evento completado
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="rounded-md bg-[#07090E] py-2">
                <div className="font-mono text-lg font-bold text-slate-100 tabular-nums">
                  {countdown.days}
                </div>
                <div className="font-mono text-[10px] text-slate-400">Días</div>
              </div>
              <div className="rounded-md bg-[#07090E] py-2">
                <div className="font-mono text-lg font-bold text-slate-100 tabular-nums">
                  {pad2(countdown.hours)}
                </div>
                <div className="font-mono text-[10px] text-slate-400">Hrs</div>
              </div>
              <div className="rounded-md bg-[#07090E] py-2">
                <div className="font-mono text-lg font-bold text-slate-100 tabular-nums">
                  {pad2(countdown.minutes)}
                </div>
                <div className="font-mono text-[10px] text-slate-400">Min</div>
              </div>
              <div className="rounded-md bg-[#07090E] py-2">
                <div className="font-mono text-lg font-bold text-amber-400 tabular-nums">
                  {pad2(countdown.seconds)}
                </div>
                <div className="font-mono text-[10px] text-slate-400">Seg</div>
              </div>
            </div>
          )}

          {event.telemetry.length > 0 && (
            <div className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-400">
              {event.telemetry.slice(0, 2).map((spec) => (
                <div key={spec.label} className="min-w-0 truncate">
                  <span>{spec.label}: </span>
                  <span className="font-mono font-medium text-slate-200 tabular-nums">
                    {spec.value}
                    {spec.unit ? ` ${spec.unit}` : ''}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/70 pt-3">
            <button
              type="button"
              onClick={() => onInspect(event)}
              className="text-xs font-semibold text-slate-200 hover:text-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Ver detalles
            </button>

            <div className="flex items-center gap-3">
              {event.isCustom && onDeleteCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustom(event.id)}
                  aria-label={`Eliminar ${event.title}`}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Eliminar</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onPin(event.id)}
                className={`inline-flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isPinned
                    ? 'text-amber-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isPinned ? 'Fijado' : 'Fijar arriba'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
