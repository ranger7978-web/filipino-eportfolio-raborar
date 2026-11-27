export function resolvePdfUrl(rawPath: string): string {
  if (/^https?:\/\//i.test(rawPath)) return rawPath
  const cleanPath = rawPath.replace(/^\.?\//, '')
  return new URL(cleanPath, document.baseURI).toString()
}
