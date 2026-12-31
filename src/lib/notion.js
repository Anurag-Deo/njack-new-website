import { useEffect, useState } from 'react';
import { api } from './api';

export function notionPageUrl(id) {
  return `/notion/?id=${encodeURIComponent(id)}`;
}

export function useNotionPage(id) {
  const [result, setResult] = useState({ id: null, data: null, error: '' });

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    api(`notion?id=${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((data) => setResult({ id, data, error: '' }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ id, data: null, error: error.message });
      });
    return () => controller.abort();
  }, [id]);

  return result.id === id ? result : { data: null, error: '' };
}
