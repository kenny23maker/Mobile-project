import { useState } from 'react';

export function useSubmit(action) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function submit(...args) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await action(...args);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  return { submit, busy, message: error?.message ?? '', fields: error?.fields ?? {} };
}
