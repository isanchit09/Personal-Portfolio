export function isValidEmail(value) {
  return (
    typeof value === 'string' &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  )
}

export function validateContactSubmission(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { data: null, error: 'Please enter your name, email, and message.' }
  }

  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  const message =
    typeof input.message === 'string' ? input.message.trim() : ''

  if (!name || !email || !message) {
    return { data: null, error: 'Please enter your name, email, and message.' }
  }

  if (name.length > 120) {
    return { data: null, error: 'Your name must be 120 characters or fewer.' }
  }

  if (!isValidEmail(email)) {
    return { data: null, error: 'Please enter a valid email address.' }
  }

  if (message.length > 5000) {
    return { data: null, error: 'Your message must be 5000 characters or fewer.' }
  }

  return {
    data: { name, email, message },
    error: null,
  }
}
