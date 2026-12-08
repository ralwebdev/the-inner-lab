// Configure permanent media here with { image: 'https://...' } or { youtube: 'https://...' }.
export const mediaConfig = { photoSlot: null, videoSlot: null, classSlot: null, testimonialSlot: null };

export function youtubeEmbed(value) {
  let url;
  try { url = new URL(value); } catch { throw new Error('Enter a valid YouTube video link.'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Enter a valid YouTube video link.');
  const host = url.hostname.toLowerCase();
  const id = host === 'youtu.be' ? url.pathname.slice(1) : ['www.youtube.com','youtube.com','m.youtube.com'].includes(host) ? (url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]) : null;
  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error('Enter a valid YouTube video link.');
  return 'https://www.youtube-nocookie.com/embed/' + id;
}

export function configuredMedia(config) {
  return Object.fromEntries(Object.entries(config).flatMap(([slot, value]) => {
    if (!value) return [];
    try {
      if (value.youtube) return [[slot, { type: 'youtube', url: youtubeEmbed(value.youtube) }]];
      const url = new URL(value.image);
      return ['http:', 'https:'].includes(url.protocol) ? [[slot, { type: 'image', url: url.href }]] : [];
    } catch { return []; }
  }));
}
