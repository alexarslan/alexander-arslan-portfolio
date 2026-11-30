const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (!path) return "";
  if (/^(https?:|data:|mailto:|tel:)/i.test(path)) {
    return path;
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}`;
}
