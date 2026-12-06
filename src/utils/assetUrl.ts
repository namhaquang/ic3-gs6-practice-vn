/**
 * Resolves a public static asset path relative to Vite's BASE_URL so that
 * images work on both root domains and GitHub Pages repository subpaths
 * (e.g. https://<user>.github.io/<repo>/).
 */
export function resolveAssetUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;

  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
