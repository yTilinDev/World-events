/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Globe, Plus, Search } from 'lucide-react';
import { ChronologyTimeline } from './components/ChronologyTimeline';
import { CreateEventModal } from './components/CreateEventModal';
import { EventCard } from './components/EventCard';
import { EventDetailModal } from './components/EventDetailModal';
import { HeroSpotlight } from './components/HeroSpotlight';
import { TopBar } from './components/TopBar';
import { WORLD_EVENTS } from './data/worldEvents';
import { EventCategory, WorldEvent } from './types/events';

type FilterCategory = 'todos' | EventCategory;
type SortMode = 'closest' | 'impact';

const CUSTOM_EVENTS_KEY = 'observatorio_cronos_custom_events_v1';
const PINNED_EVENT_KEY = 'observatorio_cronos_pinned_id_v1';

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'eclipses', label: 'Eclipses' },
  { id: 'meteoros', label: 'Lluvias de Meteoros' },
  { id: 'estaciones', label: 'Estaciones' },
  { id: 'globales', label: 'Hitos Globales' },
  { id: 'personalizados', label: 'Mis eventos' },
];

export default function App() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [category, setCategory] = useState<FilterCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [useUtc, setUseUtc] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('closest');
  const [showPast, setShowPast] = useState(false);

  const [customEvents, setCustomEvents] = useState<WorldEvent[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_EVENTS_KEY);
      return raw ? (JSON.parse(raw) as WorldEvent[]) : [];
    } catch {
      return [];
    }
  });

  const [pinnedId, setPinnedId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PINNED_EVENT_KEY);
    } catch {
      return null;
    }
  });

  const [inspectedEvent, setInspectedEvent] = useState<WorldEvent | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_EVENTS_KEY, JSON.stringify(customEvents));
    } catch {
      // Ignore storage quota errors
    }
  }, [customEvents]);

  useEffect(() => {
    try {
      if (pinnedId) {
        localStorage.setItem(PINNED_EVENT_KEY, pinnedId);
      } else {
        localStorage.removeItem(PINNED_EVENT_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [pinnedId]);

  const allEvents = useMemo(
    () => [...WORLD_EVENTS, ...customEvents],
    [customEvents]
  );

  const upcomingSorted = useMemo(() => {
    return allEvents
      .filter((ev) => new Date(ev.dateUtc).getTime() > nowMs)
      .sort(
        (a, b) =>
          new Date(a.dateUtc).getTime() - new Date(b.dateUtc).getTime()
      );
  }, [allEvents, nowMs]);

  const heroEvent = useMemo(() => {
    if (pinnedId) {
      const found = allEvents.find((ev) => ev.id === pinnedId);
      if (found) return found;
    }
    return upcomingSorted[0] ?? allEvents[0];
  }, [allEvents, pinnedId, upcomingSorted]);

  const isPinnedHero = Boolean(pinnedId && heroEvent && heroEvent.id === pinnedId);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = allEvents.filter((ev) => {
      const isFuture = new Date(ev.dateUtc).getTime() > nowMs;
      if (!showPast && !isFuture) return false;

      if (category === 'personalizados') {
        if (!ev.isCustom && ev.category !== 'personalizados') return false;
      } else if (category !== 'todos' && ev.category !== category) {
        return false;
      }

      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.subtitle.toLowerCase().includes(q) ||
        ev.region.toLowerCase().includes(q) ||
        ev.dateUtc.includes(q)
      );
    });

    return matches.sort((a, b) => {
      if (sortMode === 'impact' && b.impactLevel !== a.impactLevel) {
        return b.impactLevel - a.impactLevel;
      }
      const aTime = new Date(a.dateUtc).getTime();
      const bTime = new Date(b.dateUtc).getTime();
      const aPast = aTime <= nowMs;
      const bPast = bTime <= nowMs;
      if (aPast !== bPast) return aPast ? 1 : -1;
      return aTime - bTime;
    });
  }, [allEvents, category, nowMs, searchQuery, showPast, sortMode]);

  const handleCreateCustom = (newEvent: WorldEvent) => {
    setCustomEvents((prev) => [newEvent, ...prev]);
    setPinnedId(newEvent.id);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomEvents((prev) => prev.filter((ev) => ev.id !== id));
    if (pinnedId === id) setPinnedId(null);
    if (inspectedEvent?.id === id) setInspectedEvent(null);
  };

  const handlePinToggle = (id: string) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100">
      <TopBar
        onOpenCreate={() => setIsCreateOpen(true)}
        onSelectCustomFilter={() => setCategory('personalizados')}
      />

      <main>
        {heroEvent && (
          <HeroSpotlight
            event={heroEvent}
            nowMs={nowMs}
            useUtc={useUtc}
            isPinned={isPinnedHero}
            onClearPin={() => setPinnedId(null)}
            onInspect={setInspectedEvent}
          />
        )}

        <section
          id="cronograma"
          aria-labelledby="schedule-heading"
          className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 lg:flex-row lg:items-end">
            <div>
              <h2
                id="schedule-heading"
                className="font-display text-2xl font-bold tracking-tight text-slate-50"
              >
                Cronograma de sucesos mundiales
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Filtra por eclipses, lluvias de meteoros, estaciones astronómicas o crea tus propias cuentas regresivas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar suceso, región o año..."
                  aria-label="Buscar suceso"
                  className="w-60 rounded-md border border-slate-800 bg-[#0E131D] py-2 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setUseUtc((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#0E131D] px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-slate-600 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Globe className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>{useUtc ? 'Hora UTC' : 'Hora local'}</span>
              </button>

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Ordenar sucesos"
                className="rounded-md border border-slate-800 bg-[#0E131D] px-3 py-2 text-xs font-medium text-slate-200 focus:border-amber-500 focus:outline-none cursor-pointer"
              >
                <option value="closest">Más próximo primero</option>
                <option value="impact">Mayor relevancia</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filtrar por categoría"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0E131D] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPast}
                onChange={(e) => setShowPast(e.target.checked)}
                className="h-4 w-4 rounded border-slate-700 bg-[#0E131D] accent-amber-500"
              />
              <span>Incluir sucesos pasados</span>
            </label>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-800 bg-[#0E131D] px-6 py-12 text-center">
              <p className="font-display text-base font-semibold text-slate-200">
                {category === 'personalizados'
                  ? 'Aún no has creado ningún suceso propio'
                  : 'No hay coincidencias con tu búsqueda'}
              </p>
              <p className="mt-1.5 text-sm text-slate-400">
                {category === 'personalizados'
                  ? 'Añade un evento personalizado para seguir su cuenta regresiva al segundo.'
                  : 'Prueba limpiando el filtro de búsqueda o seleccionando otra categoría.'}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                {category === 'personalizados' ? (
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(true)}
                    className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Crear primer suceso</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('todos');
                      setSearchQuery('');
                    }}
                    className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 cursor-pointer"
                  >
                    Mostrar todos los sucesos
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((ev) => (
                <EventCard
                  key={ev.id}
                  event={ev}
                  nowMs={nowMs}
                  useUtc={useUtc}
                  isPinned={heroEvent?.id === ev.id && isPinnedHero}
                  onPin={handlePinToggle}
                  onInspect={setInspectedEvent}
                  onDeleteCustom={ev.isCustom ? handleDeleteCustom : undefined}
                />
              ))}
            </div>
          )}
        </section>

        <ChronologyTimeline
          events={allEvents}
          nowMs={nowMs}
          useUtc={useUtc}
          onInspect={setInspectedEvent}
        />
      </main>

      <footer className="border-t border-slate-800/90 py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6">
          <span>
            Observatorio Cronos · Efemérides calculadas en Tiempo Universal Coordinado (UTC).
          </span>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="font-medium text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
          >
            Añadir nuevo suceso
          </button>
        </div>
      </footer>

      <EventDetailModal
        event={inspectedEvent}
        nowMs={nowMs}
        useUtc={useUtc}
        isPinned={Boolean(
          inspectedEvent && heroEvent?.id === inspectedEvent.id && isPinnedHero
        )}
        onPin={handlePinToggle}
        onClose={() => setInspectedEvent(null)}
      />

      <CreateEventModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateCustom}
      />
    </div>
  );
}
