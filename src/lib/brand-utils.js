// Βοηθητικά για το brand.js. Δεν χρειάζεται να αλλάξει ανά πελάτη.
// Χωρίς browser APIs: το χρησιμοποιεί και το vite.config.js.

export const unsplash = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** URL μιας φωτογραφίας του brand.js ({ id } ή { src }), ή undefined για placeholder. */
export function imageSrc(image, w) {
  if (!image) return undefined;
  if (image.src) return image.src;
  if (image.id) return unsplash(image.id, w);
  return undefined;
}

/** Το alt κείμενο στη σωστή γλώσσα. */
export function imageAlt(image, lang) {
  const alt = image?.alt;
  if (!alt) return '';
  return typeof alt === 'string' ? alt : alt[lang] ?? alt.en ?? '';
}

export const mapsLink = (query) => `https://maps.google.com/?q=${encodeURIComponent(query)}`;

export const mapsEmbed = (query, zoom = 14) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;

export const activeSocials = (social = []) => social.filter((s) => s && s.url);

const toKebab = (s) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

function hexToRgbChannels(hex) {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** colors → ":root{--text:#…;--text-rgb:243 236 221;…}" */
export function themeCss(colors) {
  const decls = Object.entries(colors).flatMap(([key, value]) => {
    const name = `--${toKebab(key)}`;
    return [`${name}:${value}`, `${name}-rgb:${hexToRgbChannels(value)}`];
  });
  return `:root{${decls.join(';')}}`;
}

const escapeXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Απλό SVG favicon με τα αρχικά, ως data URI. */
export function faviconDataUri({ initials, colors }) {
  const size = initials.length > 2 ? 13 : 18;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<rect width="32" height="32" rx="6" fill="${colors.background}"/>` +
    `<text x="16" y="${size > 15 ? 22 : 20.5}" font-family="Georgia, serif" font-size="${size}" fill="${colors.text}" text-anchor="middle">${escapeXml(initials)}</text>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const escapeHtml = escapeXml;
