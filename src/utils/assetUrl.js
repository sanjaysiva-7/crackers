/**
 * Resolves public/ asset paths cleanly for both root (localhost) and subpath
 * deployments such as GitHub Pages (/crackers/).
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}
