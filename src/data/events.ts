import { EVENTS_PART_1 } from './eventsPart1';
import { EVENTS_PART_2 } from './eventsPart2';
import { EventItem } from '../types/event';

export const EVENTS: EventItem[] = [...EVENTS_PART_1, ...EVENTS_PART_2].sort((a, b) =>
  a.date.localeCompare(b.date)
);

export const CITIES: string[] = Array.from(new Set(EVENTS.map((e) => e.city))).sort();

export function getEventById(id: string): EventItem | undefined {
  return EVENTS.find((e) => e.id === id);
}
