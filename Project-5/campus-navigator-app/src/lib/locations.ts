import data from '@/data/bcb-level-1-destinations.json';
import { illustratedPoints } from '@/data/map-points';

export type Location = {
  id: string;
  name: string;
  room_number: string | null;
  type: string;
  description: string;
  verification_status: string;
};

export const LOCATIONS: Location[] = data.destinations as Location[];

const TYPE_LABELS: Record<string, string> = {
  ROOM: 'Classroom',
  AUDITORIUM: 'Auditorium',
  STUDENT_AREA: 'Student area',
};

export function typeLabel(type: string) {
  return TYPE_LABELS[type] ?? 'Location';
}

export function findLocation(id: string | undefined) {
  return LOCATIONS.find((loc) => loc.id === id);
}

export function hasMarker(id: string) {
  return Boolean(illustratedPoints[id]);
}

// Words that name the building rather than a room.
const BUILDING_WORDS = ['bcb', 'billy', 'black', 'c', 'c.', 'building'];

// "BCB 119", "room 1021" and "auditorium" all work.
export function searchLocations(query: string): Location[] {
  const tokens = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t && !BUILDING_WORDS.includes(t));
  if (tokens.length === 0) return LOCATIONS;
  return LOCATIONS.filter((loc) => {
    const text = [loc.name, loc.room_number, typeLabel(loc.type), loc.type, loc.description]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return tokens.every((t) => text.includes(t));
  });
}
