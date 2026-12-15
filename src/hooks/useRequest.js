import { useEffect, useState } from 'react';

export function useRequest(load) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ load, attempt, data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ load, attempt, error: true });
      });
    return () => controller.abort();
  }, [load, attempt]);

  const current = result?.load === load && result.attempt === attempt ? result : null;
  return {
    data: current?.data,
    error: current?.error ?? false,
    loading: current === null,
    retry: () => setAttempt((previous) => previous + 1),
  };
}
