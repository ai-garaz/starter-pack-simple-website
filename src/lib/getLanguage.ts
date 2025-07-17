export function getCurrentLanguage(path: string): "en" | "sk" {
  path = path.split(/#|\?/)[0];
  return path === "/sk" || path.startsWith("/sk/") ? "sk" : "en";
}
