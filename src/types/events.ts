export type EventCategory =
  | 'eclipses'
  | 'meteoros'
  | 'estaciones'
  | 'globales'
  | 'personalizados';

export interface TelemetrySpec {
  label: string;
  value: string;
  unit?: string;
}

export interface WorldEvent {
  id: string;
  title: string;
  subtitle: string;
  category: EventCategory;
  /** ISO 8601 UTC timestamp, e.g. '2027-08-02T10:07:00Z' */
  dateUtc: string;
  /** Region or visibility zone */
  region: string;
  /** Detailed scientific / editorial description in Spanish */
  description: string;
  /** Practical viewing advice for observers */
  observationTip: string;
  /** Relative path to generated visual asset or undefined for typographic/vector cards */
  imageUrl?: string;
  /** Short technical specs shown cleanly with tabular alignment */
  telemetry: TelemetrySpec[];
  /** Magnitude/importance rating 1..3 for sorting by impact */
  impactLevel: 1 | 2 | 3;
  /** True if created by the user locally */
  isCustom?: boolean;
}

export interface CountdownBreakdown {
  totalMs: number;
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
