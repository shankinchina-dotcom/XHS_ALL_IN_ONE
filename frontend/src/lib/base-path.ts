const baseUrl = import.meta.env.BASE_URL || "/";
const normalizedBase = `/${baseUrl.replace(/^\/+|\/+$/g, "")}`;

export const routerBasePath = normalizedBase === "/" ? "/" : normalizedBase;

export function publicApiPath(path: string): string {
  const suffix = path.replace(/^\/+/, "");
  return `${routerBasePath === "/" ? "" : routerBasePath}/api/${suffix}`;
}

export function isPublicApiPath(value: string): boolean {
  return value.startsWith(publicApiPath(""));
}
