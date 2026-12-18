// Shared helpers for the booking endpoints. Files in api/_lib are not routes.
// Needs AIRTABLE_TOKEN set in Vercel (Project > Settings > Environment Variables).

export const BASE_ID = process.env.AIRTABLE_BASE_ID || 'appPicJWhcoP70FaY';

export const TABLES = {
  bookings: { id: 'tblrtUyJPqbwzP8Gt', photosField: 'fldITRvk1ZIaBewuK' },
  quotes: { id: 'tbl5KjWZT3fNWyVM8', photosField: 'fldb8IdL584j27lUK' },
};

const API = 'https://api.airtable.com/v0';
const CONTENT_API = 'https://content.airtable.com/v0';

function token() {
  const t = process.env.AIRTABLE_TOKEN;
  if (!t) throw new Error('AIRTABLE_TOKEN is not set');
  return t;
}

function withTimeout(ms) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  return { signal: ctl.signal, done: () => clearTimeout(timer) };
}

export async function createRecord(tableId, fields) {
  const t = withTimeout(4000);
  try {
    const r = await fetch(`${API}/${BASE_ID}/${tableId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields, typecast: true }),
      signal: t.signal,
    });
    if (!r.ok) throw new Error(`Airtable ${r.status}: ${await r.text()}`);
    return (await r.json()).id;
  } finally {
    t.done();
  }
}

// Photos arrive as data URLs (the booking page shrinks them to JPEG, max 1600px).
export async function uploadPhotos(recordId, fieldId, photos, ref) {
  const list = (Array.isArray(photos) ? photos : []).slice(0, 4);
  const results = await Promise.allSettled(
    list.map(async (url, i) => {
      const m = /^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i.exec(String(url || ''));
      if (!m) throw new Error('not an image data URL');
      const t = withTimeout(3000);
      try {
        const r = await fetch(`${CONTENT_API}/${BASE_ID}/${recordId}/${fieldId}/uploadAttachment`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ contentType: m[1], file: m[2], filename: `${ref || 'photo'}-${i + 1}.jpg` }),
          signal: t.signal,
        });
        if (!r.ok) throw new Error(`upload ${r.status}`);
      } finally {
        t.done();
      }
    })
  );
  return results.filter((x) => x.status === 'rejected').length;
}

export function readBody(req) {
  let b = req.body;
  if (typeof b === 'string') {
    try { b = JSON.parse(b); } catch { b = null; }
  }
  return b && typeof b === 'object' ? b : null;
}

export const str = (v, max = 500) => (v == null ? '' : String(v).trim().slice(0, max));

export function makeRef() {
  return 'BM-' + Date.now().toString(36).toUpperCase().slice(-6);
}

export function itemLines(items) {
  return (Array.isArray(items) ? items : [])
    .map((it) => {
      const extras = [];
      if (it.takenApart) extras.push('taken apart');
      if (it.alreadyOutside) extras.push('already outside');
      const price = typeof it.unitPriceIncVat === 'number' ? ` @ £${it.unitPriceIncVat.toFixed(2)}` : '';
      return `${it.qty || 1} × ${str(it.name, 120)}${price}${extras.length ? ` (${extras.join(', ')})` : ''}`;
    })
    .join('\n');
}

export function sourceText(source) {
  if (!source) return '';
  return [str(source.page, 200), source.preset ? `preset: ${str(source.preset, 40)}` : '', source.area ? `area: ${str(source.area, 40)}` : '']
    .filter(Boolean)
    .join(' · ');
}
