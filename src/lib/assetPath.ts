export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix root-relative public asset paths with NEXT_PUBLIC_BASE_PATH for sub-path deployments. */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
