import React, { useMemo, useState } from 'react';
import { CATEGORY_LABELS } from '../data/worldEvents';
import { WorldEvent } from '../types/events';
import { formatCompactCountdown, formatEventDate, getCountdown } from '../utils/time';

interface ChronologyTimelineProps {
  events: WorldEvent[];
  nowMs: number;
  useUtc: boolean;
  onInspect: (event: WorldEvent) => void;
}

export const ChronologyTimeline: React.FC<ChronologyTimelineProps> = ({
  events,
  nowMs,
  useUtc,
  onInspect,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const upcoming = useMemo(
    () =>
      events
        .filter((ev) => new Date(ev.dateUtc).getTime() > nowMs)
        .sort(
          (a, b) =>
            new Date(a.dateUtc).getTime() - new Date(b.dateUtc).getTime()
        ),
    [events, nowMs]
  );

  const { minMs, maxMs, years } = useMemo(() => {
    const start = nowMs;
    const lastMs =
      upcoming.length > 0
        ? new Date(upcoming[upcoming.length - 1].dateUtc).getTime()
        : start + 365 * 86400 * 1000;
    const end = Math.max(lastMs + 45 * 86400 * 1000, start + 180 * 86400 * 1000);

    const startYear = new Date(start).getUTCFullYear() + 1;
    const endYear = new Date(end).getUTCFullYear();
    const yrTicks: { label: string; ms: number }[] = [];
    for (let y = startYear; y <= endYear; y++) {
      const ms = Date.UTC(y, 0, 1, 0, 0, 0);
      if (ms > start && ms < end) {
        yrTicks.push({ label: String(y), ms });
      }
    }

    return { minMs: start, maxMs: end, years: yrTicks };
  }, [nowMs, upcoming]);

  const span = Math.max(1, maxMs - minMs);

  const activeEvent = useMemo(() => {
    if (hoveredId) {
      return upcoming.find((e) => e.id === hoveredId) ?? upcoming[0] ?? null;
    }
    return upcoming[0] ?? null;
  }, [hoveredId, upcoming]);

  const activeCountdown = activeEvent
    ? getCountdown(activeEvent.dateUtc, nowMs)
    : null;

  return (
    <section
      id="linea-temporal"
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6"
    >
      <div className="rounded-xl border border-slate-800 bg-[#0E131D] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-end">
          <div>
            <h2
              id="timeline-heading"
              className="font-display text-xl font-bold text-slate-50 sm:text-2xl"
            >
              Línea temporal de próximos sucesos
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Distribución cronológica de los eventos futuros desde hoy. Pasa el cursor o selecciona un nodo para consultar el tiempo exacto.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            {upcoming.length} sucesos programados
          </div>
        </div>

        {upcoming.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            No hay sucesos futuros visibles con los filtros actuales.
          </div>
        ) : (
          <>
            <div className="mt-6 overflow-x-auto pb-2">
              <div className="min-w-[680px]">
                <svg
                  viewBox="0 0 1000 150"
                  className="h-36 w-full select-none cursor-crosshair"
                  role="img"
                  aria-label="Gráfico cronológico de sucesos futuros"
                >
                  {/* Base horizontal axis */}
                  <line
                    x1="36"
                    y1="82"
                    x2="964"
                    y2="82"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />

                  {/* Today marker */}
                  <line
                    x1="36"
                    y1="38"
                    x2="36"
                    y2="112"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="36"
                    y="132"
                    textAnchor="middle"
                    className="fill-amber-400 font-mono text-[11px]"
                  >
                    Hoy
                  </text>

                  {/* Year tick lines */}
                  {years.map((yr) => {
                    const x = 36 + ((yr.ms - minMs) / span) * 928;
                    return (
                      <g key={yr.label}>
                        <line
                          x1={x}
                          y1="26"
                          x2={x}
                          y2="112"
                          stroke="#334155"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={x}
                          y="132"
                          textAnchor="middle"
                          className="fill-slate-400 font-mono text-[11px]"
                        >
                          {yr.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Event nodes */}
                  {upcoming.map((ev, idx) => {
                    const evMs = new Date(ev.dateUtc).getTime();
                    const x = 36 + ((evMs - minMs) / span) * 928;
                    const isSelected = activeEvent?.id === ev.id;
                    const stemHeight = idx % 2 === 0 ? 28 : 44;
                    const cy = 82 - stemHeight;
                    const nodeColor =
                      ev.category === 'eclipses'
                        ? '#F59E0B'
                        : ev.category === 'meteoros'
                        ? '#06B6D4'
                        : '#94A3B8';

                    return (
                      <g
                        key={ev.id}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredId(ev.id)}
                        onClick={() => onInspect(ev)}
                      >
                        <line
                          x1={x}
                          y1="82"
                          x2={x}
                          y2={cy}
                          stroke={isSelected ? '#F59E0B' : '#334155'}
                          strokeWidth={isSelected ? '2' : '1.25'}
                        />
                        <circle
                          cx={x}
                          cy={cy}
                          r={isSelected ? 7 : 5}
                          fill={isSelected ? '#F59E0B' : nodeColor}
                          stroke="#07090E"
                          strokeWidth="2"
                        />
                        <circle cx={x} cy={cy} r="14" fill="transparent" />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {activeEvent && activeCountdown && (
              <div className="mt-4 flex flex-col justify-between gap-4 rounded-lg border border-slate-800 bg-[#07090E] p-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                    <span className="text-amber-400">
                      {CATEGORY_LABELS[activeEvent.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatEventDate(activeEvent.dateUtc, useUtc)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{activeEvent.region}</span>
                  </div>
                  <div className="mt-1 truncate font-display text-base font-bold text-slate-100">
                    {activeEvent.title}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="font-mono text-xs text-slate-400">
                      Faltan
                    </div>
                    <div className="font-mono text-base font-bold text-amber-400 tabular-nums">
                      {formatCompactCountdown(activeCountdown)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspect(activeEvent)}
                    className="rounded-md border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Abrir ficha
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
