import { useState } from 'react'
import Button from '../components/ui/Button'
import LabBackground from '../components/ui/LabBackground'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { CAPABILITIES } from '../data/labOverview'

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  service: '',
  message: '',
}

const INQUIRY_GUIDANCE = [
  {
    code: '01 // PROJECT GOALS',
    title: 'What you want to achieve',
    description:
      'Share your main objective, who the product is for, and what success looks like for your business or team.',
  },
  {
    code: '02 // REQUIRED FEATURES',
    title: 'Core scope & functionality',
    description:
      'Mention key pages, custom workflows, e-commerce needs, or third-party integrations you have in mind.',
  },
  {
    code: '03 // PREFERRED SERVICES',
    title: 'Where DEVINTCO can help',
    description:
      'Select the capability that best matches your needs—whether it is a new build, redesign, UI/UX, or ongoing support.',
  },
]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const nextErrors = {}

  if (!values.name.trim()) {
    nextErrors.name = 'Please enter your name.'
  }

  if (!values.email.trim()) {
    nextErrors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  if (!values.service) {
    nextErrors.service = 'Please select a service.'
  }

  if (!values.message.trim()) {
    nextErrors.message = 'Please share a brief description of your project.'
  }

  return nextErrors
}

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear the error for this field as soon as the user updates it
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setIsSubmitted(false)
      return
    }

    setErrors({})
    setIsSubmitted(true)
  }

  function handleReset() {
    setFormData(INITIAL_FORM_STATE)
    setErrors({})
    setIsSubmitted(false)
  }

  const inputBaseClasses =
    'mt-2 w-full rounded-xl border bg-lab-obsidian/85 px-4 py-3 text-sm text-white placeholder:text-lab-muted/60 transition-colors duration-200'

  return (
    <>
      {/* 1. Contact Introduction */}
      <section
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden border-b border-lab-border bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <LabBackground />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-lab-border bg-lab-surface/75 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_#22d3ee]"
              />
              <span className="font-mono text-xs font-medium tracking-widest text-lab-silver uppercase">
                TRANSMISSION // CONTACT
              </span>
            </div>

            <h1
              id="contact-heading"
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-lab-silver via-lab-cyan-glow to-lab-violet-glow bg-clip-text text-transparent">
                meaningful.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-lab-muted sm:text-lg">
              Have a digital project, redesign, or web application in mind?
              Use the project inquiry interface below to outline your goals and
              preferred capabilities.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Two-Column Contact Layout */}
      <section
        aria-labelledby="inquiry-section-heading"
        className="bg-lab-obsidian py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Inquiry Guidance & Navigation Links */}
            <div className="space-y-8 lg:col-span-5">
              <SectionHeader
                id="inquiry-section-heading"
                eyebrow="BRIEFING GUIDE // 03"
                title="What to include in your"
                highlight="inquiry."
                description="Sharing clear context upfront helps us understand your scope and recommend the right design and engineering approach."
              />

              <div className="space-y-4">
                {INQUIRY_GUIDANCE.map((item, index) => (
                  <Reveal
                    key={item.code}
                    delay={index * 80}
                    className="rounded-xl border border-lab-border bg-lab-surface/60 p-5 backdrop-blur-sm"
                  >
                    <span className="font-mono text-[11px] font-medium tracking-widest text-lab-cyan-glow uppercase">
                      {item.code}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-lab-muted">
                      {item.description}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button to="/services" variant="secondary">
                  Explore Services
                </Button>
                <Button to="/portfolio" variant="secondary">
                  Explore Experiments
                </Button>
              </div>
            </div>

            {/* Right Column: Accessible Controlled Inquiry Form */}
            <Reveal delay={120} className="lg:col-span-7">
              <div className="rounded-2xl border border-lab-border bg-lab-navy/65 p-6 backdrop-blur-md sm:p-8 lg:p-10">
                <div className="mb-6 flex items-center justify-between border-b border-lab-border pb-4 font-mono text-xs tracking-widest uppercase">
                  <span className="text-lab-cyan-glow">
                    PROJECT BRIEF // CONSOLE
                  </span>
                  <span className="text-lab-muted">DEMO MODE</span>
                </div>

                {isSubmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-lab-cyan-glow/50 bg-lab-obsidian/80 p-6 sm:p-8"
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-lab-cyan/40 bg-lab-navy px-3 py-1 font-mono text-[11px] tracking-widest text-lab-cyan-glow uppercase">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-lab-cyan-glow"
                      />
                      VALIDATION PASSED // LOCAL DEMO
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      Inquiry preview ready
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-lab-silver/90 sm:text-base">
                      This is a <strong>local demo submission</strong>. No
                      backend or email service is currently connected, so no
                      message has been transmitted to DEVINTCO.
                    </p>

                    <dl className="mt-6 space-y-2 border-t border-lab-border pt-4 text-sm">
                      <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                        <dt className="font-mono text-xs text-lab-muted uppercase sm:w-24">
                          Name:
                        </dt>
                        <dd className="text-white">{formData.name}</dd>
                      </div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                        <dt className="font-mono text-xs text-lab-muted uppercase sm:w-24">
                          Email:
                        </dt>
                        <dd className="text-white">{formData.email}</dd>
                      </div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                        <dt className="font-mono text-xs text-lab-muted uppercase sm:w-24">
                          Service:
                        </dt>
                        <dd className="text-lab-cyan-glow">
                          {formData.service}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={handleReset}
                      >
                        Reset Demo Form
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                      >
                        Name <span className="text-lab-cyan-glow">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`${inputBaseClasses} ${
                          errors.name
                            ? 'border-rose-400/80'
                            : 'border-lab-border focus:border-lab-cyan-glow'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-2 text-xs text-rose-300"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                      >
                        Email <span className="text-lab-cyan-glow">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`${inputBaseClasses} ${
                          errors.email
                            ? 'border-rose-400/80'
                            : 'border-lab-border focus:border-lab-cyan-glow'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-2 text-xs text-rose-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                      >
                        Service <span className="text-lab-cyan-glow">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'contact-service-error' : undefined
                        }
                        value={formData.service}
                        onChange={handleChange}
                        className={`${inputBaseClasses} ${
                          errors.service
                            ? 'border-rose-400/80'
                            : 'border-lab-border focus:border-lab-cyan-glow'
                        }`}
                      >
                        <option value="" disabled>
                          Select a capability...
                        </option>
                        {CAPABILITIES.map((capability) => (
                          <option
                            key={capability.number}
                            value={capability.title}
                            className="bg-lab-obsidian text-white"
                          >
                            {capability.number} — {capability.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          role="alert"
                          className="mt-2 text-xs text-rose-300"
                        >
                          {errors.service}
                        </p>
                      )}
                    </div>

                    {/* Project Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs tracking-wider text-lab-silver uppercase"
                      >
                        Project Message{' '}
                        <span className="text-lab-cyan-glow">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your project goals, key features, or questions..."
                        className={`${inputBaseClasses} resize-y ${
                          errors.message
                            ? 'border-rose-400/80'
                            : 'border-lab-border focus:border-lab-cyan-glow'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-2 text-xs text-rose-300"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-mono text-[11px] text-lab-muted">
                        Local demo only — no backend connected yet.
                      </p>
                      <Button type="submit" variant="primary">
                        Preview Inquiry
                        <span aria-hidden="true" className="font-mono text-xs">
                          -&gt;
                        </span>
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
