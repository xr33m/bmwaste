// POST /api/booking: called by the booking page (book/engine.js) when a customer books.
// Saves the booking to Airtable and replies {ok:true, ref}. Any error returns a non-200,
// so the page falls back to sending the booking on WhatsApp and nothing is lost.
import { TABLES, createRecord, uploadPhotos, readBody, str, makeRef, itemLines, sourceText } from './_lib/airtable.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const d = readBody(req);
  if (!d) return res.status(400).json({ ok: false });

  const ref = str(d.ref, 40) || makeRef();
  // Spam trap: the page sends a hidden field that people never fill in.
  if (d.hp) return res.status(200).json({ ok: true, ref });

  const c = d.customer || {};
  if (!str(c.name) || !str(c.mobile)) return res.status(400).json({ ok: false });

  const a = d.address || {};
  const w = d.when || {};
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(w.date, 10)) ? w.date : undefined;
  const area = str(a.area, 80) + (a.confirmArea ? ' (check area)' : '');

  const fields = {
    Ref: ref,
    Status: 'New',
    Received: str(d.createdAt, 40) || new Date().toISOString(),
    Name: str(c.name, 120),
    Mobile: str(c.mobile, 40),
    Address: str(a.line1, 200),
    Postcode: str(a.postcode, 12),
    Area: area,
    'Collection date': date,
    'Time slot': str(w.text, 120) || str(w.slotHours, 60),
    Access: str(d.where && d.where.text, 120),
    Items: [itemLines(d.items), d.vanLoad ? `Van load: ${str(d.vanLoad, 60)}` : ''].filter(Boolean).join('\n'),
    Total: typeof d.total === 'number' ? d.total : undefined,
    Notes: str(c.notes, 2000),
    Summary: str(d.summary, 5000),
    'Source page': sourceText(d.source),
  };
  if (str(c.email)) fields.Email = str(c.email, 200);
  Object.keys(fields).forEach((k) => fields[k] === undefined && delete fields[k]);

  try {
    const id = await createRecord(TABLES.bookings.id, fields);
    if (Array.isArray(d.photos) && d.photos.length) {
      await uploadPhotos(id, TABLES.bookings.photosField, d.photos, ref);
    }
    return res.status(200).json({ ok: true, ref });
  } catch (e) {
    console.error('booking failed', ref, e && e.message);
    return res.status(502).json({ ok: false });
  }
}
