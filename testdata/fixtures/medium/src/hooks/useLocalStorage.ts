import { useState } from 'react';

export function useLocalStorage(key: string, initial: string) {
  const [value, setValue] = useState(() => window.localStorage.getItem(key) ?? initial);

  const update = (next: string) => {
    window.localStorage.setItem(key, next);
    setValue(next);
  };

  return [value, update] as const;
}
