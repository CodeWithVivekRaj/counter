import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';

const API_URL     = 'https://jsonplaceholder.typicode.com/todos?_limit=100';
const TIMEOUT_MS  = 10_000;

export function useFetchItems() {
  const { incrementPressCount, setItems, setLoading, setError } = useAppStore();
  const controllerRef = useRef<AbortController | null>(null);

  // Abort any in-flight request when the component unmounts
  useEffect(() => {
    return () => { controllerRef.current?.abort(); };
  }, []);

  return async () => {
    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    const { signal } = controllerRef.current;

    const timeoutId = setTimeout(() => controllerRef.current?.abort(), TIMEOUT_MS);

    incrementPressCount();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const items = await response.json();
      setItems(items);
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return;
      setError(e instanceof Error ? e.message : 'Failed to fetch');
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };
}
