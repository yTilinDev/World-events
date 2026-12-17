import React, { useEffect, useState } from 'react';
import { CalendarPlus, Check, Copy, Pin, X } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/worldEvents';
import { WorldEvent } from '../types/events';
import {
  downloadEventIcs,
  formatCompactCountdown,
  formatEventDate,
  getCountdown,
  pad2,
} from '../utils/time';
import { EventImage } from './EventImage';

interface EventDetailModalProps {
  event: WorldEvent | null;
  nowMs: number;
  useUtc: boolean;
  isPinned: boolean;
  onPin: (id: string) => void;
  onClose: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  nowMs,
  useUtc,
  isPinned,
  onPin,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const countdown = getCountdown(event.dateUtc, nowMs);

  const handleCopy = async () => {
    const summary = `${event.title} (${formatEventDate(event.dateUtc, useUtc)}) — Faltan ${formatCompactCountdown(countdown)}. Región: ${event.region}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-event-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-[#0E131D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full border-b border-slate-800 bg-[#07090E] sm:h-64">
          <EventImage
            imageUrl={event.imageUrl}
            alt={event.title}
            category={event.category}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E131D] via-[#0E131D]/30 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha del suceso"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 bg-[#07090E]/90 text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-amber-400">{CATEGORY_LABELS[event.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatEventDate(event.dateUtc, useUtc)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{event.region}</span>
          </div>

          <h2
            id="modal-event-title"
            className="mt-3 font-display text-2xl font-bold text-slate-50 sm:text-3xl [text-wrap:balance]"
          >
            {event.title}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-slate-300">
            {event.subtitle}
          </p>

          <div className="mt-6 rounded-lg border border-slate-800 bg-[#07090E] p-4">
            <div className="font-mono text-xs text-slate-400">
              Cuenta regresiva en tiempo real
            </div>
            {countdown.isPast ? (
              <div className="mt-2 font-mono text-xl font-bold text-emerald-400">
                Suceso completado
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-4 gap-3 text-center">
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-50 tabular-nums sm:text-3xl">
                    {countdown.days}
                  </div>
                  <div className="font-mono text-xs text-slate-400">Días</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-50 tabular-nums sm:text-3xl">
                    {pad2(countdown.hours)}
                  </div>
                  <div className="font-mono text-xs text-slate-400">Horas</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-50 tabular-nums sm:text-3xl">
                    {pad2(countdown.minutes)}
                  </div>
                  <div className="font-mono text-xs text-slate-400">Minutos</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-amber-400 tabular-nums sm:text-3xl">
                    {pad2(countdown.seconds)}
                  </div>
                  <div className="font-mono text-xs text-slate-400">Segundos</div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-200">
                Descripción del fenómeno
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {event.description}
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-200">
                Recomendación de observación
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {event.observationTip}
              </p>
            </div>
          </div>

          {event.telemetry.length > 0 && (
            <div className="mt-6 border-t border-slate-800 pt-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Parámetros técnicos
              </h3>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {event.telemetry.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border border-slate-800 bg-[#07090E] px-3.5 py-3"
                  >
                    <dt className="text-xs text-slate-400">{spec.label}</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-100 tabular-nums">
                      {spec.value}{' '}
                      {spec.unit && (
                        <span className="text-xs font-normal text-slate-400">
                          {spec.unit}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => downloadEventIcs(event)}
              className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Guardar en calendario (.ics)</span>
            </button>

            <button
              type="button"
              onClick={() => onPin(event.id)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Pin className="h-4 w-4" aria-hidden="true" />
              <span>{isPinned ? 'Fijado arriba' : 'Fijar como principal'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copiado' : 'Copiar resumen'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
