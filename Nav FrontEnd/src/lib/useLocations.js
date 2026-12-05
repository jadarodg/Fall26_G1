import { useEffect, useState } from "react";
import { loadLocations } from "./locations";

let cache = null;

// Loads the BCB Floor 1 directory once and shares it between screens.
export default function useLocations() {
  const [state, setState] = useState(
    cache ? { ...cache, loading: false } : { locations: [], source: null, loading: true }
  );

  useEffect(() => {
    if (cache) return;
    let live = true;
    loadLocations().then((result) => {
      cache = result;
      if (live) setState({ ...result, loading: false });
    });
    return () => {
      live = false;
    };
  }, []);

  return state;
}
