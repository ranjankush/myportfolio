import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);

  return (
    <button
      aria-label="Toggle theme"
      className="ml-2 inline-flex items-center rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
      onClick={() => setDark((d) => !d)}
    >
      {dark ? '🌙' : '☀️'}
    </button>
  );
}
