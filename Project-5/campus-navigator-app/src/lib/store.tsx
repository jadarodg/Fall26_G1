import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export type Colors = {
  blue: string;
  gold: string;
  page: string;
  card: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
};

const LIGHT: Colors = {
  blue: '#0033a0',
  gold: '#eaaa00',
  page: '#f5f4ee',
  card: '#ffffff',
  ink: '#13213d',
  muted: '#6f7889',
  line: '#ece8dc',
  accent: '#0033a0',
};

const DARK: Colors = {
  blue: '#0033a0',
  gold: '#eaaa00',
  page: '#0e1424',
  card: '#18203a',
  ink: '#eef1f8',
  muted: '#9aa5bd',
  line: '#263052',
  accent: '#7fa2ff',
};

type Store = {
  colors: Colors;
  dark: boolean;
  setDark: (value: boolean) => void;
  accessibleRoutes: boolean;
  setAccessibleRoutes: (value: boolean) => void;
  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
};

const StoreContext = createContext<Store | null>(null);

const SAVED_KEY = 'nav.savedRooms';
const DARK_KEY = 'nav.dark';
const ACCESSIBLE_KEY = 'nav.accessibleRoutes';

// Saved rooms and settings live on the device (AsyncStorage).
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [dark, setDarkState] = useState<boolean>(system === 'dark');
  const [accessibleRoutes, setAccessibleState] = useState(true);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.multiGet([SAVED_KEY, DARK_KEY, ACCESSIBLE_KEY])
      .then((pairs) => {
        const values = Object.fromEntries(pairs);
        if (values[SAVED_KEY]) setSaved(JSON.parse(values[SAVED_KEY] as string));
        if (values[DARK_KEY] != null) setDarkState(values[DARK_KEY] === 'true');
        if (values[ACCESSIBLE_KEY] != null) setAccessibleState(values[ACCESSIBLE_KEY] === 'true');
      })
      .catch(() => {});
  }, []);

  const setDark = useCallback((value: boolean) => {
    setDarkState(value);
    AsyncStorage.setItem(DARK_KEY, String(value)).catch(() => {});
  }, []);

  const setAccessibleRoutes = useCallback((value: boolean) => {
    setAccessibleState(value);
    AsyncStorage.setItem(ACCESSIBLE_KEY, String(value)).catch(() => {});
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Store>(
    () => ({
      colors: dark ? DARK : LIGHT,
      dark,
      setDark,
      accessibleRoutes,
      setAccessibleRoutes,
      saved,
      isSaved: (id: string) => saved.includes(id),
      toggleSaved,
    }),
    [dark, setDark, accessibleRoutes, setAccessibleRoutes, saved, toggleSaved]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
