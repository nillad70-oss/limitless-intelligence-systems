import { NextResponse } from 'next/server'
import { CLASS_NAME, nextClass } from '../../../lib/nextClass'

// ─────────────────────────────────────────────────────────────────────
// Skills To Income™ registration → GoHighLevel
//
// Every registration is forwarded to a GoHighLevel workflow
// ("Inbound Webhook" trigger). That workflow creates/updates the contact,
// tags it `skills-to-income`, emails the internal notification and sends
// the registrant their confirmation.
//
// Set the webhook URL in Vercel → Settings → Environment Variables:
//   GHL_STI_WEBHOOK_URL = https://services.leadconnectorhq.com/hooks/...
// (or paste it into FALLBACK_WEBHOOK_URL below).
// ─────────────────────────────────────────────────────────────────────
const FALLBACK_WEBHOOK_URL = ''

const clean = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: bots fill hidden fields. Pretend success, drop it.
  if (clean(body.company)) return NextResponse.json({ success: true })

  const fullName = clean(body.fullName, 120)
  const email = clean(body.email, 160).toLowerCase()
  const phone = clean(body.phone, 40)
  const profession = clean(body.profession, 120)

  if (!fullName || !email || !phone || !profession) {
    return NextResponse.json({ error: 'Please fill in all four fields.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return NextResponse.json({ error: 'Please enter a valid WhatsApp or phone number.' }, { status: 400 })
  }

  const [firstName, ...rest] = fullName.split(/\s+/)
  const payload = {
    full_name: fullName,
    first_name: firstName,
    last_name: rest.join(' '),
    email,
    phone,
    profession,
    class_name: CLASS_NAME,
    class_date: nextClass().iso, // GHL uses this for 24h / 1h reminders
    class_date_label: `${nextClass().label}, ${nextClass().time}`,
    source: 'limitlessintelligencesystems.com/skills-to-income',
    registered_at: new Date().toISOString(),
  }

  const webhook = process.env.GHL_STI_WEBHOOK_URL || FALLBACK_WEBHOOK_URL
  if (!webhook) {
    console.error('[skills-to-income] No GHL webhook configured. Lost registration:', JSON.stringify(payload))
    return NextResponse.json(
      { error: 'Registration is temporarily unavailable. Please email info@limitlesshealthcareai.com to save your seat.' },
      { status: 503 },
    )
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error(`GHL responded ${res.status}`)
  } catch (err) {
    console.error('[skills-to-income] Forward failed:', err, JSON.stringify(payload))
    return NextResponse.json(
      { error: 'We couldn’t save your seat just now. Please try again in a minute.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ success: true })
}
