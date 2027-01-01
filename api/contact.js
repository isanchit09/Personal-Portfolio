import {
  isValidEmail,
  validateContactSubmission,
} from '../src/utils/contact.js'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[character]
  })
}

function parseBody(body) {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return null
    }
  }

  return body
}

export function createContactHandler({
  env = process.env,
  fetchImpl = fetch,
  logger = console,
} = {}) {
  return async function contactHandler(req, res) {
    res.setHeader('Cache-Control', 'no-store')

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).json({ error: 'Method not allowed.' })
    }

    const contentLength = Number(req.headers?.['content-length'])
    if (Number.isFinite(contentLength) && contentLength > 8192) {
      return res.status(413).json({ error: 'Request is too large.' })
    }

    const body = parseBody(req.body)
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ error: 'Please check your message and try again.' })
    }

    if (typeof body.website === 'string' && body.website.trim()) {
      return res.status(400).json({ error: 'Unable to process this request.' })
    }

    const { data, error } = validateContactSubmission(body)
    if (error) {
      return res.status(400).json({ error })
    }

    const apiKey = env.RESEND_API_KEY
    const recipient = env.CONTACT_TO_EMAIL
    const sender = env.CONTACT_FROM_EMAIL

    if (!apiKey || !recipient || !isValidEmail(recipient) || !sender) {
      return res.status(503).json({
        error: 'Message delivery is not configured yet. Please email directly.',
      })
    }

    const escapedName = escapeHtml(data.name)
    const escapedEmail = escapeHtml(data.email)
    const escapedMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br>')

    try {
      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: data.email,
          subject: 'New portfolio contact message',
          text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
          html: `<p><strong>Name:</strong> ${escapedName}</p><p><strong>Email:</strong> ${escapedEmail}</p><p><strong>Message:</strong><br>${escapedMessage}</p>`,
        }),
        signal: AbortSignal.timeout(10000),
      })

      if (!response.ok) {
        logger.error('Resend rejected the portfolio contact message.', response.status)
        return res.status(502).json({
          error: 'Unable to send your message right now. Please email directly.',
        })
      }

      return res.status(200).json({ message: 'Your message has been sent.' })
    } catch {
      logger.error('Unable to reach Resend for the portfolio contact message.')
      return res.status(502).json({
        error: 'Unable to send your message right now. Please email directly.',
      })
    }
  }
}

export default createContactHandler()
