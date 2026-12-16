import { normalizePathname } from "./normalizePathname";

// True when the page opens without login, such as /health.
// Exact match only, so /health doesn't make /healthz or /health/x public.
export const isPublicPath = (
  pathname: string,
  publicPaths: readonly string[]
): boolean => {
  const path = normalizePathname(pathname);
  return publicPaths.some(
    (publicPath) => normalizePathname(publicPath) === path
  );
};
