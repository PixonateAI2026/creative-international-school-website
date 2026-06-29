export function assetPath(path) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const normalizedPath = path.replace(/^\//, '');

  return `${base}/${normalizedPath}`;
}
