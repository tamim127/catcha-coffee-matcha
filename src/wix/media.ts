const STATIC = 'https://static.wixstatic.com/media/';

/**
 * A CMS image field holds either a plain https URL (what the seed wrote) or a
 * `wix:image://v1/<mediaId>/<name>#originWidth=..&originHeight=..` URI (what the Media Manager
 * writes when the owner picks a picture in the dashboard). Both must render.
 */
export function imageUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value) return null;

  if (value.startsWith('wix:image://')) {
    // wix:image://v1/<mediaId>/<display name>#...
    const withoutScheme = value.slice('wix:image://'.length).split('#')[0];
    const parts = withoutScheme.split('/').filter(Boolean);
    const mediaId = parts[0] === 'v1' ? parts[1] : parts[0];
    return mediaId ? STATIC + mediaId : null;
  }

  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  if (value.startsWith('/')) return value;
  return STATIC + value;
}

/**
 * Ask the Wix image service for a sized copy. Only static.wixstatic.com understands this;
 * anything else is returned untouched.
 */
export function sized(value: unknown, width: number, height: number, quality = 85): string | null {
  const url = imageUrl(value);
  if (!url || !url.startsWith(STATIC)) return url;
  const id = url.slice(STATIC.length).split('/')[0];
  if (!id) return url;
  const ext = id.includes('.') ? id.slice(id.lastIndexOf('.') + 1) : 'jpg';
  return `${STATIC}${id}/v1/fill/w_${width},h_${height},al_c,q_${quality},enc_auto/image.${ext}`;
}
