import { useState } from 'react'
import { Link } from 'react-router-dom'

const CONTACT_EMAIL = 'safetymens98@gmail.com'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.honey) return

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio inquiry from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setStatus('success')
      setFeedback('Message sent successfully! Thanks for reaching out.')
      setForm({ name: '', email: '', message: '', honey: '' })
    } catch {
      setStatus('error')
      setFeedback(
        `Could not send right now. Please email me directly at ${CONTACT_EMAIL}.`
      )
    }
  }

  return (
    <footer id="contact" className="w-full py-14 mt-auto scroll-mt-28">
      <div className="page-shell">
        <div className="glass-panel grid gap-12 rounded-3xl px-8 py-10 mb-12 md:grid-cols-2 md:gap-16 md:px-10">
          <div className="space-y-6">
            <h2 className="font-headline-lg text-[34px] font-extrabold leading-tight text-on-surface md:text-[40px]">
              Get in Touch
            </h2>
            <p className="font-body-md text-body-md font-semibold text-on-surface-variant max-w-md">
              Looking to collaborate on computer networking, distributed systems, data analytics, or
              software engineering projects? Let&apos;s connect and build reliable solutions.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-3 font-data-mono text-[15px] font-bold text-primary transition-colors hover:text-secondary"
            >
              <span className="material-symbols-outlined text-[22px]">mail</span>
              {CONTACT_EMAIL}
            </a>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              name="_honey"
              value={form.honey}
              onChange={(e) => setForm({ ...form, honey: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  className="font-label-caps text-label-caps font-extrabold uppercase text-on-surface-variant ml-1"
                  htmlFor="footer-name"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="footer-name"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 font-body-md text-[16px] font-semibold text-on-surface transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  className="font-label-caps text-label-caps font-extrabold uppercase text-on-surface-variant ml-1"
                  htmlFor="footer-email"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="footer-email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 font-body-md text-[16px] font-semibold text-on-surface transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="font-label-caps text-label-caps font-extrabold uppercase text-on-surface-variant ml-1"
                htmlFor="footer-message"
              >
                Message
              </label>
              <textarea
                id="footer-message"
                name="message"
                rows="4"
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 font-body-md text-[16px] font-semibold text-on-surface transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="vibrant-button w-full rounded-2xl px-7 py-3.5 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-white transition-all duration-200 disabled:opacity-65 md:w-auto cursor-pointer"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {feedback && (
                <p
                  role="status"
                  className={`font-body-md text-[16px] font-bold ${
                    status === 'error' ? 'text-error' : 'text-primary'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/70 pt-8 md:flex-row md:items-center md:justify-between">
          <Link
            to="/"
            className="font-display text-[20px] font-extrabold text-primary transition-colors hover:text-secondary"
          >
            Joseph Mensah
          </Link>
          <div className="font-data-mono text-data-mono font-bold text-on-surface text-center">
            © 2026 Joseph Mensah. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
