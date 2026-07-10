/**
 * Prefix static public assets with the deploy base path.
 * On GitHub Pages the app lives at /goatwise-web/, so root paths like
 * /goat-parts-diagram.png would 404 without this prefix.
 */
export function assetPath(path: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}
