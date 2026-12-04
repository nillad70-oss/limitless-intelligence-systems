'use client'

import { useState } from 'react'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function RegistrationForm({ classDay, classTime }: { classDay: string; classTime: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [firstName, setFirstName] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/skills-to-income', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.')
      setFirstName(String(data.fullName || '').trim().split(/\s+/)[0])
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="sti-success" role="status">
        <div style={{ fontSize: 44 }}>🎉</div>
        <h3>You&rsquo;re in{firstName ? `, ${firstName}` : ''}!</h3>
        <p>
          Your seat for <strong>Skills To Income™</strong> is reserved for{' '}
          <strong>{classDay}, {classTime}</strong>.
        </p>
        <p>
          Check your email (and your spam folder, just in case) for your class link. Put it in your
          calendar now. We&rsquo;ll see you there!
        </p>
      </div>
    )
  }

  return (
    <form className="sti-form" onSubmit={onSubmit} noValidate={false}>
      {error && <div className="sti-error" role="alert">{error}</div>}

      <div className="sti-field">
        <label htmlFor="fullName">Full Name</label>
        <input id="fullName" name="fullName" type="text" autoComplete="name" required placeholder="Your first and last name" />
      </div>

      <div className="sti-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </div>

      <div className="sti-field">
        <label htmlFor="phone">WhatsApp / Phone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+1 555 123 4567" />
        <p className="sti-hint">Include your country code if you&rsquo;re outside the US.</p>
      </div>

      <div className="sti-field">
        <label htmlFor="profession">Profession</label>
        <input id="profession" name="profession" type="text" list="sti-professions" required placeholder="e.g. Registered Nurse, Teacher" />
        <datalist id="sti-professions">
          <option value="Registered Nurse" />
          <option value="Licensed Practical Nurse" />
          <option value="Nurse Practitioner" />
          <option value="Teacher" />
          <option value="Social Worker" />
          <option value="Administrator" />
          <option value="HR Professional" />
          <option value="Accountant" />
          <option value="Manager" />
        </datalist>
      </div>

      {/* Honeypot — hidden from people, catches spam bots */}
      <div className="sti-hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="sti-btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Saving your seat…' : 'Reserve My Free Seat'}
      </button>
      <p className="sti-privacy">We&rsquo;ll send your class link and reminders by email and WhatsApp. No spam, ever.</p>
    </form>
  )
}
