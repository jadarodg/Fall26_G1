import bundled from "../data/bcb-level-1-destinations.json";
import { illustratedPoints } from "../data/map-points.js";

export const MAP_ID = "bcb-level-1";

const TYPE_LABELS = {
  ROOM: "Classroom",
  AUDITORIUM: "Auditorium",
  STUDENT_AREA: "Student area",
};

export function typeLabel(type) {
  return TYPE_LABELS[type] || "Location";
}

// Try the Express API first (dev server proxies /api to localhost:3000).
// The site is also hosted as static files, so fall back to the copy of the
// directory that ships with the app.
export async function loadLocations() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`/api/maps/${MAP_ID}/locations`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    clearTimeout(timer);
    const type = res.headers.get("content-type") || "";
    if (res.ok && type.includes("application/json")) {
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0) {
        return { locations: rows, source: "api" };
      }
    }
  } catch {
    // API not reachable, use the bundled data
  }
  return { locations: bundled.destinations, source: "bundled" };
}

// Words that name the building rather than a room.
const BUILDING_WORDS = new Set(["bcb", "billy", "black", "c", "c.", "building"]);

// "BCB 119", "room 1021" and "auditorium" all work.
export function searchLocations(locations, query) {
  const tokens = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t && !BUILDING_WORDS.has(t));
  if (tokens.length === 0) return locations;
  return locations.filter((loc) => {
    const text = [loc.name, loc.room_number, typeLabel(loc.type), loc.type, loc.description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return tokens.every((t) => text.includes(t));
  });
}

export function findLocation(locations, id) {
  return locations.find((loc) => loc.id === id);
}

// True when the clean floor plan has a confirmed marker for this location.
export function hasMarker(id) {
  return Boolean(illustratedPoints[id]);
}
