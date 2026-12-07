import { useState } from 'react'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeader from '../../components/ui/SectionHeader'
import usePageMeta from '../../utils/usePageMeta'
import { OFFICIAL_CAPABILITIES, STUDIO_INFO } from '../../data/officialContent'

const INITIAL_STATE = { name: '', email: '', service: '', message: '' }
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errs = {}
  if (!values.name.trim()) errs.name = 'Please enter your name.'
  if (!values.email.trim()) errs.email = 'Please enter your email address.'
  else if (!EMAIL_REGEX.test(values.email.trim()))
    errs.email = 'Please enter a valid email address.'
  if (!values.service) errs.service = 'Please select a service.'
  if (!values.message.trim())
    errs.message = 'Please share a brief description of your project.'
  return errs
}

/**
 * Phase 6 / Identity 5: CONTACT — THE CONNECTION
 * Deep navy & electric cyan; calm, welcoming inquiry console with official
 * Amaravati location, clickable phone/email/WhatsApp links, and validated local demo form.
 */
export default function PreviewContactV4() {
  usePageMeta({
    title: 'Contact — DEVINTCO',
    description:
      'Connect with DEVINTCO in Amaravati, Andhra Pradesh, India via email, phone, WhatsApp, or our project enquiry form.',
  })

  const [formData, setFormData] = useState(INITIAL_STATE)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate(formData)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  function handleReset() {
    setFormData(INITIAL_STATE)
    setErrors({})
    setSubmitted(false)
  }

  const fieldClass =
    'mt-2 w-full rounded-xl border bg-[#060b18]/90 px-4 py-3 text-sm text-white placeholder:text-lab-muted/60 transition-colors'

  return (
    <section
      aria-labelledby="v4-contact-heading"
      className="relative isolate overflow-hidden bg-[#060b18] py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 75% 25%, rgba(34, 211, 238, 0.12) 0%, rgba(11, 16, 32, 0.6) 55%, transparent 85%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Official Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#0b1528]/85 px-3.5 py-1.5 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]"
                />
                <span className="font-mono text-[11px] font-medium tracking-widest text-lab-silver uppercase sm:text-xs">
                  THE CONNECTION // CONTACT
                </span>
              </div>

              <h1
                id="v4-contact-heading"
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
              >
                Let&apos;s build{' '}
                <span className="bg-gradient-to-r from-white via-cyan-300 to-cyan-400 bg-clip-text text-transparent">
                  something meaningful.
                </span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-lab-muted sm:text-lg">
                Have an idea, a business, or a project in mind? Reach out
                directly or preview your project brief below.
              </p>
            </div>

            {/* Official Studio Coordinates & Direct Links */}
            <Reveal delay={80} className="space-y-4 rounded-2xl border border-cyan-400/20 bg-[#0a1326]/75 p-6 backdrop-blur-sm">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                  STUDIO LOCATION &amp; REACH
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {STUDIO_INFO.location}
                </p>
                <p className="text-xs text-lab-muted">{STUDIO_INFO.reach}</p>
              </div>

              <div className="border-t border-lab-border pt-4">
                <p className="font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                  DIRECT PHONE
                </p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-1 inline-block font-mono text-sm text-white transition-colors hover:text-lab-cyan-glow"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>

              <div className="border-t border-lab-border pt-4">
                <p className="font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                  EMAIL ENQUIRY
                </p>
                <a
                  href={STUDIO_INFO.emailHref}
                  className="mt-1 inline-block font-mono text-sm break-all text-white transition-colors hover:text-lab-cyan-glow"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>

              <div className="border-t border-lab-border pt-4">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-400/45 bg-cyan-400/10 px-4 py-2.5 font-mono text-xs tracking-wider text-cyan-200 uppercase transition-colors hover:border-cyan-300 hover:bg-cyan-400/20"
                >
                  Enquire on WhatsApp ({STUDIO_INFO.phoneDisplay})
                </a>
                <p className="mt-2.5 font-mono text-[11px] text-lab-muted">
                  {STUDIO_INFO.responseTimeNote}
                </p>
              </div>
            </Reveal>

            <div className="flex flex-wrap gap-3">
              <Button to="/services" variant="secondary">
                Services &amp; Pricing
              </Button>
              <Button to="/portfolio" variant="secondary">
                View Portfolio
              </Button>
            </div>
          </div>

          {/* Right: Clean Focused Inquiry Form */}
          <Reveal delay={140} className="lg:col-span-7">
            <div className="rounded-2xl border border-cyan-400/25 bg-[#0a1326]/85 p-5 shadow-[0_24px_70px_rgba(3,7,18,0.7)] backdrop-blur-md sm:p-8 lg:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-cyan-400/45 bg-[#060b18]/85 p-6 sm:p-8"
                >
                  <SectionHeader
                    eyebrow="LOCAL DEMO // VALIDATED"
                    title="Inquiry preview"
                    highlight="ready."
                    description="This is a local demo confirmation only. No backend or email service is connected yet, so no message has been sent. Please use the direct email, phone, or WhatsApp links to reach DEVINTCO."
                  />
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleReset}
                    >
                      Reset Demo Form
                    </Button>
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="inline-flex items-center justify-center rounded-lg border border-lab-violet-glow/60 bg-lab-violet px-6 py-3 text-sm font-medium tracking-wide text-white transition-all duration-200 hover:bg-lab-violet-glow"
                    >
                      Email {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="v4-name"
                      className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                    >
                      Name <span className="text-lab-cyan-glow">*</span>
                    </label>
                    <input
                      id="v4-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`${fieldClass} ${
                        errors.name
                          ? 'border-rose-400/80'
                          : 'border-lab-border focus:border-lab-cyan-glow'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="v4-email"
                      className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                    >
                      Email <span className="text-lab-cyan-glow">*</span>
                    </label>
                    <input
                      id="v4-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`${fieldClass} ${
                        errors.email
                          ? 'border-rose-400/80'
                          : 'border-lab-border focus:border-lab-cyan-glow'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="v4-service"
                      className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                    >
                      Service <span className="text-lab-cyan-glow">*</span>
                    </label>
                    <select
                      id="v4-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      className={`${fieldClass} ${
                        errors.service
                          ? 'border-rose-400/80'
                          : 'border-lab-border focus:border-lab-cyan-glow'
                      }`}
                    >
                      <option value="" disabled>
                        Select a capability...
                      </option>
                      {OFFICIAL_CAPABILITIES.map((cap) => (
                        <option
                          key={cap.number}
                          value={cap.title}
                          className="bg-[#060b18] text-white"
                        >
                          {cap.number} — {cap.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="v4-message"
                      className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                    >
                      Project Message{' '}
                      <span className="text-lab-cyan-glow">*</span>
                    </label>
                    <textarea
                      id="v4-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your goals, key features, or questions..."
                      aria-invalid={Boolean(errors.message)}
                      className={`${fieldClass} resize-y ${
                        errors.message
                          ? 'border-rose-400/80'
                          : 'border-lab-border focus:border-lab-cyan-glow'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono text-[11px] text-lab-muted">
                      Local demo form — no backend connected.
                    </span>
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      Preview Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
