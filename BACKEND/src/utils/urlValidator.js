export function validateUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  try {
    const parsed = new URL(value.trim());

    if (!["http:", "https:"].includes(parsed.protocol)) return null;

    return parsed.href;
  } catch {
    return null;
  }
}