import { useEffect, useState } from 'react';

function useFetch(url) {
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });

  // Fiecare cerere are o „cheie”: adresa + de câte ori s-a apăsat Retry
  const key = url ? `${url}#${reloadCount}` : null;

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((json) => setResult({ key, data: json, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setResult({
            key,
            data: null,
            error: 'Something went wrong. Please check your connection and try again.',
          });
        }
      });

    // Dacă adresa se schimbă înainte să vină răspunsul, anulăm cererea veche
    return () => controller.abort();
  }, [url, key]);

  const retry = () => setReloadCount((count) => count + 1);

  // Rezultatul e valabil doar dacă aparține cererii curente
  const isCurrent = result.key === key;

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    loading: Boolean(url) && !isCurrent,
    retry,
  };
}

export default useFetch;