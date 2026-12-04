import type { Metadata } from 'next'
import RegistrationForm from './RegistrationForm'
import { nextClass } from '../../lib/nextClass'

// Re-check the date every hour so the page always shows the upcoming class.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Skills To Income™ — Free Live Class | Limitless Intelligence Systems™',
  description:
    'A free live class for nurses, teachers and professional women with 3+ years of experience. Discover how your skills can become scalable digital income with AI. Saturday, 11 AM Eastern.',
  alternates: { canonical: 'https://www.limitlessintelligencesystems.com/skills-to-income' },
  openGraph: {
    title: 'Skills To Income™ — Free Live Class',
    description:
      'Your experience already has value. See how to turn it into scalable digital income with AI. Saturday, 11 AM Eastern.',
    url: 'https://www.limitlessintelligencesystems.com/skills-to-income',
    siteName: 'Limitless Intelligence Systems™',
    type: 'website',
  },
}

const discover = [
  {
    title: 'Why your skills are worth more outside the 9-to-5',
    body: 'The know-how your employer pays you for once can be packaged to pay you again and again.',
  },
  {
    title: 'The Limitless Equation™',
    body: 'AI + Skills + Knowledge = Scalable Income™ — the simple formula behind everything we teach.',
  },
  {
    title: 'What people are already paying for',
    body: 'The digital products that fit your profession, and which one is your lowest-hanging fruit.',
  },
  {
    title: 'Why now is the easiest time in history to start',
    body: 'AI does the heavy lifting. No tech background, no big budget, no quitting your job.',
  },
]

const professions = [
  'Nurses',
  'Teachers',
  'Social Workers',
  'Administrators',
  'HR Professionals',
  'Accountants',
  'Managers',
  'Therapists',
  'Caregivers',
  'Coaches',
]

export default function SkillsToIncomePage() {
  const next = nextClass()
  const CLASS_DAY = next.label
  const CLASS_TIME = next.time
  return (
    <div className="sti">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap"
      />
      <style>{css}</style>

      <header className="sti-top">
        <a href="/" className="sti-logo">
          <span className="sti-infinity">∞</span> Limitless Intelligence Systems™
        </a>
        <a href="#register" className="sti-top-cta">Save My Seat</a>
      </header>

      {/* HERO */}
      <section className="sti-hero">
        <div className="sti-wrap sti-hero-grid">
          <div>
            <p className="sti-eyebrow">Free Live Class · {CLASS_DAY} · {CLASS_TIME}</p>
            <h1 className="sti-h1">
              Skills To Income<span className="sti-tm">™</span>
            </h1>
            <p className="sti-lede">
              Your experience already has value. In one Saturday morning, see how professional
              women are turning years of hard-earned know-how into <em>scalable digital income</em> —
              with AI doing the heavy lifting.
            </p>
            <div className="sti-qualify">
              <span className="sti-check">✓</span>
              <p>
                <strong>3+ years of experience in your field? You qualify.</strong>
                <br />
                Nurses, teachers and professional women — this one is for you.
              </p>
            </div>
            <div className="sti-meta">
              <div><span>When</span>{CLASS_DAY}, {CLASS_TIME}</div>
              <div><span>Where</span>Live online — link sent after you register</div>
              <div><span>Cost</span>Free</div>
            </div>
          </div>

          <div id="register" className="sti-card">
            <h2 className="sti-card-title">Reserve Your Free Seat</h2>
            <p className="sti-card-sub">Seats are limited so the class stays interactive.</p>
            <RegistrationForm classDay={CLASS_DAY} classTime={CLASS_TIME} />
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="sti-section sti-alt">
        <div className="sti-wrap">
          <p className="sti-kicker">Who It&rsquo;s For</p>
          <h2 className="sti-h2">If you&rsquo;ve built real expertise, you&rsquo;re already qualified.</h2>
          <p className="sti-body">
            You don&rsquo;t need a business degree or a tech background. You need what you already
            have: <strong>three or more years of doing your job well.</strong> That experience is the
            raw material.
          </p>
          <ul className="sti-tags">
            {professions.map((p) => (
              <li key={p}>{p}</li>
            ))}
            <li className="sti-tag-more">…and every woman with 3+ years of expertise</li>
          </ul>
        </div>
      </section>

      {/* WHAT YOU'LL DISCOVER */}
      <section className="sti-section">
        <div className="sti-wrap">
          <p className="sti-kicker">In This Class You&rsquo;ll Discover</p>
          <h2 className="sti-h2">The what and the why behind turning skills into income.</h2>
          <div className="sti-grid">
            {discover.map((d, i) => (
              <div key={d.title} className="sti-point">
                <span className="sti-num">0{i + 1}</span>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOST */}
      <section className="sti-section sti-alt">
        <div className="sti-wrap sti-host">
          <img src="/images/founder-about.jpg" alt="Leonilla Addeh, RN, MSN-Ed" className="sti-host-img" />
          <div>
            <p className="sti-kicker">Your Host</p>
            <h2 className="sti-h2">Leonilla Addeh, RN, MSN-Ed</h2>
            <p className="sti-host-title">AI-Powered Business Strategist · Founder &amp; CEO, Limitless Intelligence Systems™</p>
            <p className="sti-body">
              27+ years in nursing — from the bedside to infection control, nurse education and
              Director of Nursing leadership. In her fifties, Leonilla pivoted into AI and digital
              business, and now helps professional women do the same: take the expertise they
              already have and turn it into income that isn&rsquo;t tied to a time clock.
            </p>
            <p className="sti-quote">&ldquo;If I could do it, my sister, so can you.&rdquo;</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sti-final">
        <div className="sti-wrap">
          <h2 className="sti-h2 sti-center">Your future should feel expensive, not exhausting.</h2>
          <p className="sti-body sti-center">
            Join us {CLASS_DAY} at {CLASS_TIME}. Bring a pen, a cup of tea, and your curiosity.
          </p>
          <div className="sti-center">
            <a href="#register" className="sti-btn">Save My Free Seat</a>
          </div>
        </div>
      </section>

      <footer className="sti-footer">
        <p>AI + Skills + Knowledge = Scalable Income™</p>
        <p>© {new Date().getFullYear()} Limitless Intelligence Systems™ · info@limitlesshealthcareai.com</p>
        <p className="sti-fine">
          This is an educational class. Results vary and no specific income is promised.
        </p>
      </footer>
    </div>
  )
}

const css = `
.sti{--ivory:#FAF6F0;--champ:#F5F0E8;--gold:#C89B3C;--gold2:#D4AF37;--ink:#1A1410;--mid:#5C4A2A;--mut:#8A7660;
  background:var(--ivory);color:var(--ink);font-family:Montserrat,system-ui,sans-serif;line-height:1.65;min-height:100vh}
.sti *{box-sizing:border-box}
.sti-wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.sti-top{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;max-width:1120px;margin:0 auto}
.sti-logo{color:var(--ink);text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.02em}
.sti-infinity{background:linear-gradient(135deg,var(--gold),var(--gold2));-webkit-background-clip:text;color:transparent;font-size:22px;vertical-align:-2px}
.sti-top-cta{font-size:13px;font-weight:600;color:var(--gold);text-decoration:none;border:1px solid var(--gold);padding:8px 16px;border-radius:999px}
.sti-hero{padding:40px 0 72px}
.sti-hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:start}
.sti-eyebrow,.sti-kicker{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.sti-h1{font-family:'Playfair Display',Georgia,serif;font-size:clamp(44px,7vw,76px);line-height:1.05;margin:14px 0 20px;font-weight:700}
.sti-tm{font-size:.35em;vertical-align:super;color:var(--gold)}
.sti-lede{font-size:19px;color:var(--mid);max-width:560px}
.sti-lede em{font-style:normal;font-weight:600;color:var(--ink);background:linear-gradient(transparent 62%,rgba(212,175,55,.35) 62%)}
.sti-qualify{display:flex;gap:14px;margin:28px 0;padding:18px 20px;background:#fff;border:1px solid rgba(200,155,60,.35);border-radius:14px}
.sti-qualify p{margin:0;font-size:15px;color:var(--mid)}
.sti-qualify strong{color:var(--ink)}
.sti-check{flex:none;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#fff;display:grid;place-items:center;font-weight:700}
.sti-meta{display:grid;gap:8px;font-size:15px}
.sti-meta span{display:inline-block;width:70px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.sti-card{background:#fff;border-radius:20px;padding:32px;box-shadow:0 20px 60px rgba(92,74,42,.12);border-top:4px solid var(--gold);position:sticky;top:20px}
.sti-card-title{font-family:'Playfair Display',Georgia,serif;font-size:28px;margin:0 0 4px}
.sti-card-sub{color:var(--mut);font-size:14px;margin:0 0 20px}
.sti-field{margin-bottom:16px}
.sti-field label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.sti-field input{width:100%;padding:13px 14px;border:1px solid #E5DCCB;border-radius:10px;font:inherit;font-size:15px;background:var(--ivory);color:var(--ink)}
.sti-field input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(200,155,60,.18);background:#fff}
.sti-hint{font-size:12px;color:var(--mut);margin-top:4px}
.sti-btn{display:inline-block;width:auto;border:0;cursor:pointer;padding:16px 32px;border-radius:999px;font:inherit;font-weight:700;font-size:16px;color:#fff;text-decoration:none;
  background:linear-gradient(135deg,var(--gold),var(--gold2));box-shadow:0 10px 24px rgba(200,155,60,.35);transition:transform .15s}
.sti-btn:hover{transform:translateY(-2px)}
.sti-btn[disabled]{opacity:.6;cursor:wait;transform:none}
.sti-form .sti-btn{width:100%}
.sti-privacy{font-size:12px;color:var(--mut);text-align:center;margin:12px 0 0}
.sti-error{background:#FDECEA;color:#8A1F11;padding:10px 12px;border-radius:8px;font-size:14px;margin-bottom:12px}
.sti-success{text-align:center;padding:12px 0}
.sti-success h3{font-family:'Playfair Display',Georgia,serif;font-size:28px;margin:8px 0}
.sti-success p{color:var(--mid)}
.sti-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.sti-section{padding:80px 0}
.sti-alt{background:var(--champ)}
.sti-h2{font-family:'Playfair Display',Georgia,serif;font-size:clamp(28px,4vw,40px);line-height:1.2;margin:10px 0 18px;max-width:760px}
.sti-body{font-size:17px;color:var(--mid);max-width:720px}
.sti-tags{list-style:none;padding:0;margin:28px 0 0;display:flex;flex-wrap:wrap;gap:10px}
.sti-tags li{background:#fff;border:1px solid rgba(200,155,60,.35);padding:8px 16px;border-radius:999px;font-size:14px;font-weight:500}
.sti-tags .sti-tag-more{background:transparent;border-style:dashed;color:var(--mut)}
.sti-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:32px}
.sti-point{background:#fff;padding:28px;border-radius:16px;border:1px solid #EFE6D6}
.sti-num{font-family:'Playfair Display',Georgia,serif;font-size:32px;color:var(--gold)}
.sti-point h3{font-size:18px;margin:6px 0 8px}
.sti-point p{margin:0;color:var(--mid);font-size:15px}
.sti-host{display:grid;grid-template-columns:320px 1fr;gap:48px;align-items:center}
.sti-host-img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px;box-shadow:0 20px 50px rgba(92,74,42,.18)}
.sti-host-title{font-weight:600;color:var(--gold);font-size:14px;margin:-8px 0 16px}
.sti-quote{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:22px;margin-top:20px}
.sti-final{padding:88px 0;background:radial-gradient(ellipse at top,#fff,var(--ivory))}
.sti-center{text-align:center;margin-left:auto;margin-right:auto}
.sti-final .sti-btn{margin-top:20px}
.sti-footer{text-align:center;padding:36px 24px;font-size:13px;color:var(--mut);border-top:1px solid #EFE6D6}
.sti-footer p{margin:4px 0}
.sti-footer p:first-child{color:var(--gold);font-weight:600}
.sti-fine{font-size:11px}
@media (max-width:860px){
  .sti-hero-grid,.sti-host{grid-template-columns:1fr;gap:36px}
  .sti-card{position:static;padding:24px}
  .sti-grid{grid-template-columns:1fr}
  .sti-host-img{max-width:320px}
  .sti-section{padding:60px 0}
}
`
