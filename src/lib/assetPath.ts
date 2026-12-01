/**
 * Prefix a root-relative asset path ("/audio/...") with the deploy base path.
 *
 * Next.js applies `basePath` to its own routes and bundles, but not to raw
 * strings handed to Howler or useGLTF. On GitHub Pages the site lives under
 * "/PokeEarth", so those URLs need the prefix added here. Locally the base
 * path is empty and paths pass through unchanged.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(BASE_PATH + "/")) return path;
  return BASE_PATH + path;
}
