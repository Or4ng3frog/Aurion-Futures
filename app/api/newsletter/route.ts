/* ==========================================================================
   Newsletter signup → Brevo double opt-in (DSGVO).
   Brevo emails a confirmation link; the contact is only added to the list
   after the click. Required env vars (Vercel → Settings → Environment):
     BREVO_API_KEY          API key (Brevo → SMTP & API → API keys)
     BREVO_LIST_ID          numeric ID of the newsletter list
     BREVO_DOI_TEMPLATE_ID  numeric ID of the double opt-in template
   Without them the endpoint answers 503 and the form says so.
   ========================================================================== */
import { NextResponse } from 'next/server';
import { site } from '../../lib/site';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'invalid_email' }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  if (!apiKey || !listId || !templateId) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }

  let res: Response;
  try {
    res = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        email,
        includeListIds: [listId],
        templateId,
        redirectionUrl: `${site.url}/newsletter/confirmed`
      })
    });
  } catch (err) {
    console.error('[newsletter] Brevo unreachable', err);
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }

  // 201/204 = confirmation mail sent.
  if (res.ok) return NextResponse.json({ ok: true });

  const detail = await res.text().catch(() => '');
  // Already a contact: report success so the form never reveals whether an
  // address is subscribed. Any other 400 (wrong list/template ID, bad key
  // scope) is a configuration error and must not look like a success.
  if (res.status === 400 && /duplicate_parameter|already exist/i.test(detail)) {
    return NextResponse.json({ ok: true });
  }

  console.error('[newsletter] Brevo error', res.status, detail);
  return NextResponse.json({ error: 'upstream' }, { status: 502 });
}
