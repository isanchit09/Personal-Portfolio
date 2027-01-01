import { useState } from 'react'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'
import {
  isValidEmail,
  validateContactSubmission,
} from '../utils/contact.js'

const fieldClassName =
  'mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none'

function ContactSection() {
  const [submissionMessage, setSubmissionMessage] = useState(null)
  const [copyFeedback, setCopyFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const recipient = portfolioData.email.trim()

  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable.')
      }

      await navigator.clipboard.writeText(recipient)
      setCopyFeedback({
        type: 'status',
        text: 'Email address copied to clipboard.',
      })
    } catch (error) {
      console.error('Unable to copy the contact email address.', error)
      setCopyFeedback({
        type: 'error',
        text: 'Could not access the clipboard. You can select the email address to copy it.',
      })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isValidEmail(recipient)) {
      setSubmissionMessage({
        type: 'error',
        text: 'Add a valid contact email to portfolioData.email in src/data/portfolio.js before using the form.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const validation = validateContactSubmission({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    })

    if (validation.error) {
      setSubmissionMessage({
        type: 'error',
        text: validation.error,
      })
      return
    }

    setIsSubmitting(true)
    setSubmissionMessage(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...validation.data,
          website: String(formData.get('website') || ''),
        }),
      })
      const result = await response.json()

      if (!response.ok) {
        setSubmissionMessage({
          type: 'error',
          text:
            typeof result.error === 'string'
              ? result.error
              : 'Unable to send your message right now. Please email directly.',
        })
        return
      }

      setSubmissionMessage({
        type: 'status',
        text: 'Your message has been sent. Thank you for reaching out.',
      })
      form.reset()
    } catch (error) {
      console.error('Unable to submit the portfolio contact message.', error)
      setSubmissionMessage({
        type: 'error',
        text: 'Unable to send your message right now. Please email directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      aria-labelledby="contact-title"
      className="border-t border-line py-20 sm:py-28"
      id="contact"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description={portfolioData.contactMessage}
            eyebrow="08 / Contact"
            id="contact-title"
            title="Let’s talk"
          />

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Contact details
              </h3>
              {portfolioData.location && (
                <p className="mt-4 text-sm text-muted">
                  {portfolioData.location}
                </p>
              )}
              <div className="mt-4">
                {isValidEmail(recipient) ? (
                  <>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        className="text-sm text-accent transition hover:text-accent-cool"
                        href={`mailto:${recipient}`}
                      >
                        {recipient}
                      </a>
                      <Button
                        onClick={handleCopyEmail}
                        variant="secondary"
                      >
                        <svg
                          aria-hidden="true"
                          className="mr-2 size-4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.7"
                          viewBox="0 0 24 24"
                        >
                          <rect height="13" rx="2" width="13" x="8" y="8" />
                          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                        </svg>
                        Copy email
                      </Button>
                    </div>
                    {copyFeedback && (
                      <p
                        className={`mt-3 text-sm ${copyFeedback.type === 'error' ? 'text-error' : 'text-accent-cool'}`}
                        role={
                          copyFeedback.type === 'error' ? 'alert' : 'status'
                        }
                      >
                        {copyFeedback.text}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-muted">
                    [Add your email address to portfolioData.email]
                  </p>
                )}
              </div>

            </div>

            <form
              className="portfolio-card p-5 sm:p-8"
              onSubmit={handleSubmit}
            >
              <div aria-hidden="true" className="hidden">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  autoComplete="off"
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="contact-name"
                  >
                    Name
                  </label>
                  <input
                    autoComplete="name"
                    className={`${fieldClassName} contact-field`}
                    id="contact-name"
                    maxLength={120}
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="contact-email"
                  >
                    Your email
                  </label>
                  <input
                    autoComplete="email"
                    className={`${fieldClassName} contact-field`}
                    id="contact-email"
                    maxLength={254}
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    className={`${fieldClassName} contact-field min-h-36 resize-y`}
                    id="contact-message"
                    maxLength={5000}
                    name="message"
                    placeholder="Write your message..."
                    required
                    rows="5"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col items-start gap-4">
                <Button disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </Button>
                {submissionMessage && (
                  <p
                    className={`text-sm leading-6 ${submissionMessage.type === 'error' ? 'text-error' : 'text-accent-cool'}`}
                    role={
                      submissionMessage.type === 'error' ? 'alert' : 'status'
                    }
                    aria-live="polite"
                  >
                    {submissionMessage.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default ContactSection
