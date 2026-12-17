import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EventCategory, WorldEvent } from '../types/events';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (event: WorldEvent) => void;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [dateLocal, setDateLocal] = useState('');
  const [category, setCategory] = useState<EventCategory>('personalizados');
  const [region, setRegion] = useState('Global');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Escribe un nombre para el suceso.');
      return;
    }
    if (!dateLocal) {
      setError('Selecciona una fecha y hora válida.');
      return;
    }

    const parsed = new Date(dateLocal);
    if (Number.isNaN(parsed.getTime())) {
      setError('La fecha introducida no es válida.');
      return;
    }

    const newEvent: WorldEvent = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Cuenta regresiva personalizada',
      category,
      dateUtc: parsed.toISOString(),
      region: region.trim() || 'Global',
      description:
        description.trim() ||
        'Suceso registrado manualmente en tu observatorio local.',
      observationTip:
        'Configura tu recordatorio descargando el archivo de calendario (.ics) desde la ficha del evento.',
      telemetry: [
        { label: 'Origen', value: 'Local', unit: 'usuario' },
        {
          label: 'Año',
          value: String(parsed.getFullYear()),
        },
      ],
      impactLevel: 2,
      isCustom: true,
    };

    onCreate(newEvent);
    setTitle('');
    setSubtitle('');
    setDateLocal('');
    setRegion('Global');
    setDescription('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-event-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-700 bg-[#0E131D] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2
              id="create-event-title"
              className="font-display text-xl font-bold text-slate-50"
            >
              Añadir suceso personalizado
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Crea una cuenta regresiva propia para cualquier lanzamiento, viaje o hito mundial.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="ev-title"
              className="block text-xs font-medium text-slate-300"
            >
              Nombre del suceso
            </label>
            <input
              id="ev-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Lanzamiento Artemis III, Cometa o Mundial"
              className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-date"
                className="block text-xs font-medium text-slate-300"
              >
                Fecha y hora (tu zona horaria)
              </label>
              <input
                id="ev-date"
                type="datetime-local"
                value={dateLocal}
                onChange={(e) => setDateLocal(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2.5 font-mono text-sm text-slate-100 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ev-category"
                className="block text-xs font-medium text-slate-300"
              >
                Categoría
              </label>
              <select
                id="ev-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-amber-500 focus:outline-none"
              >
                <option value="personalizados">Personalizados</option>
                <option value="eclipses">Eclipses</option>
                <option value="meteoros">Lluvias de Meteoros</option>
                <option value="estaciones">Estaciones</option>
                <option value="globales">Hitos Globales</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-subtitle"
                className="block text-xs font-medium text-slate-300"
              >
                Subtítulo breve
              </label>
              <input
                id="ev-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Ej. Misión lunar tripulada"
                className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ev-region"
                className="block text-xs font-medium text-slate-300"
              >
                Región / Lugar
              </label>
              <input
                id="ev-region"
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="Ej. Global / Madrid / Cabo Cañaveral"
                className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ev-desc"
              className="block text-xs font-medium text-slate-300"
            >
              Notas (opcional)
            </label>
            <textarea
              id="ev-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalles de observación, recordatorios o contexto..."
              className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#07090E] px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
            >
              Guardar cuenta regresiva
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
