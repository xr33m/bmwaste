// POST /api/quote: called by the booking page when a customer asks for a price from photos.
// Saves the request and photos to Airtable and replies {ok:true, ref}. Any error returns a
// non-200, so the page falls back to WhatsApp.
import { TABLES, createRecord, uploadPhotos, readBody, str, makeRef, itemLines, sourceText } from './_lib/airtable.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const d = readBody(req);
  if (!d) return res.status(400).json({ ok: false });

  const ref = str(d.ref, 40) || makeRef();
  if (d.hp) return res.status(200).json({ ok: true, ref });

  const c = d.customer || {};
  if (!str(c.mobile)) return res.status(400).json({ ok: false });

  const a = d.address || {};
  const fields = {
    Ref: ref,
    Status: 'New',
    Received: str(d.createdAt, 40) || new Date().toISOString(),
    Name: str(c.name, 120),
    Mobile: str(c.mobile, 40),
    Postcode: str(a.postcode, 12),
    Area: str(a.area, 80) + (a.confirmArea ? ' (check area)' : ''),
    Description: str(c.notes, 2000),
    Items: itemLines(d.items),
    Estimate: typeof d.total === 'number' && d.total > 0 ? d.total : undefined,
    Summary: str(d.summary, 5000),
    'Source page': sourceText(d.source),
  };
  if (str(c.email)) fields.Email = str(c.email, 200);
  Object.keys(fields).forEach((k) => fields[k] === undefined && delete fields[k]);

  try {
    const id = await createRecord(TABLES.quotes.id, fields);
    if (Array.isArray(d.photos) && d.photos.length) {
      await uploadPhotos(id, TABLES.quotes.photosField, d.photos, ref);
    }
    return res.status(200).json({ ok: true, ref });
  } catch (e) {
    console.error('quote failed', ref, e && e.message);
    return res.status(502).json({ ok: false });
  }
}
