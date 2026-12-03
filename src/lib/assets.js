// Resolves image file names used in src/data/* to bundled URLs.
const files = import.meta.glob('../assets/**/*.webp', { eager: true, import: 'default' });

export function asset(folder, name) {
  if (!name) return null;
  return files[`../assets/${folder}/${name}`] ?? null;
}
