import { useCallback, useEffect, useState } from "react";

// localStorage can be missing or blocked, so every call is wrapped.
function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore, the setting just won't persist
  }
}

const SAVED_KEY = "nav.savedRooms";
const THEME_KEY = "nav.theme";
const ACCESSIBLE_KEY = "nav.accessibleRoutes";

export function useSavedRooms() {
  const [saved, setSaved] = useState(() => read(SAVED_KEY, []));

  const toggle = useCallback((id) => {
    setSaved((current) => {
      const next = current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id];
      write(SAVED_KEY, next);
      return next;
    });
  }, []);

  return { saved, toggle, isSaved: (id) => saved.includes(id) };
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function getTheme() {
  return read(THEME_KEY, "light") === "dark" ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    applyTheme(theme);
    write(THEME_KEY, theme);
  }, [theme]);

  return [theme, setTheme];
}

export function useAccessibleRoutes() {
  const [on, setOn] = useState(() => read(ACCESSIBLE_KEY, true));
  const update = (value) => {
    setOn(value);
    write(ACCESSIBLE_KEY, value);
  };
  return [on, update];
}
