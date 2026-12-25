/** Returns the URL when it is a valid https link, otherwise an empty string. */
export function httpsUrl(value: string | undefined | null): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return '';
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' ? url.toString() : '';
  } catch {
    return '';
  }
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
