const key = 'portfolio-nextjs:favorites';
const eventName = 'portfolio-nextjs:favorites-change';
let memory = '[]';
let memoryOnly = false;

export function getFavoritesSnapshot() {
  if (memoryOnly) return memory;
  try {
    return window.localStorage.getItem(key) ?? memory;
  } catch {
    return memory;
  }
}

export function getServerFavoritesSnapshot() {
  return '[]';
}

export function subscribeFavorites(callback: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === key || event.key === null) callback();
  }
  window.addEventListener('storage', onStorage);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(eventName, callback);
  };
}

export function parseFavorites(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(slug: string) {
  const favorites = parseFavorites(getFavoritesSnapshot());
  memory = JSON.stringify(favorites.includes(slug)
    ? favorites.filter((item) => item !== slug)
    : [...favorites, slug]);
  try {
    window.localStorage.setItem(key, memory);
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(eventName));
}
