import assert from 'node:assert/strict'
import test from 'node:test'
import { createContactHandler } from '../api/contact.js'
import { validateContactSubmission } from '../src/utils/contact.js'

const validEnvironment = {
  RESEND_API_KEY: 'test-api-key',
  CONTACT_TO_EMAIL: 'owner@example.com',
  CONTACT_FROM_EMAIL: 'Portfolio <contact@example.com>',
}

function createResponse() {
  return {
    body: null,
    headers: {},
    statusCode: null,
    json(body) {
      this.body = body
      return this
    },
    setHeader(name, value) {
      this.headers[name] = value
      return this
    },
    status(statusCode) {
      this.statusCode = statusCode
      return this
    },
  }
}

function createRequest({ body, contentLength, method = 'POST' }) {
  return {
    body,
    headers: contentLength ? { 'content-length': contentLength } : {},
    method,
  }
}

test('contact validation trims valid fields', () => {
  assert.deepEqual(
    validateContactSubmission({
      name: '  Alex Example ',
      email: ' alex@example.com ',
      message: ' Hello there. ',
    }),
    {
      data: {
        name: 'Alex Example',
        email: 'alex@example.com',
        message: 'Hello there.',
      },
      error: null,
    },
  )
})

test('contact validation rejects invalid email and oversized content', () => {
  assert.match(
    validateContactSubmission({
      name: 'Alex',
      email: 'not-an-email',
      message: 'Hello',
    }).error,
    /valid email/,
  )

  assert.match(
    validateContactSubmission({
      name: 'Alex',
      email: 'alex@example.com',
      message: 'x'.repeat(5001),
    }).error,
    /5000 characters/,
  )
})

test('contact endpoint rejects non-POST requests', async () => {
  const response = createResponse()
  const handler = createContactHandler({ env: validEnvironment })

  await handler(createRequest({ method: 'GET' }), response)

  assert.equal(response.statusCode, 405)
  assert.equal(response.headers.Allow, 'POST')
})

test('contact endpoint rejects oversized requests before delivery', async () => {
  let deliveryAttempted = false
  const response = createResponse()
  const handler = createContactHandler({
    env: validEnvironment,
    fetchImpl: async () => {
      deliveryAttempted = true
      return { ok: true }
    },
  })

  await handler(
    createRequest({
      body: {},
      contentLength: '8193',
    }),
    response,
  )

  assert.equal(response.statusCode, 413)
  assert.equal(deliveryAttempted, false)
})

test('contact endpoint sends escaped content through Resend', async () => {
  let requestUrl
  let requestOptions
  const response = createResponse()
  const handler = createContactHandler({
    env: validEnvironment,
    fetchImpl: async (url, options) => {
      requestUrl = url
      requestOptions = options
      return { ok: true }
    },
  })

  await handler(
    createRequest({
      body: {
        name: 'Alex <script>',
        email: 'alex@example.com',
        message: 'Hello <script>alert("x")</script>',
      },
    }),
    response,
  )

  const email = JSON.parse(requestOptions.body)
  assert.equal(response.statusCode, 200)
  assert.equal(requestUrl, 'https://api.resend.com/emails')
  assert.deepEqual(email.to, ['owner@example.com'])
  assert.equal(email.reply_to, 'alex@example.com')
  assert.match(email.html, /Alex &lt;script&gt;/)
  assert.doesNotMatch(email.html, /<script>/)
})

test('contact endpoint requires delivery configuration', async () => {
  const response = createResponse()
  const handler = createContactHandler({ env: {} })

  await handler(
    createRequest({
      body: {
        name: 'Alex',
        email: 'alex@example.com',
        message: 'Hello',
      },
    }),
    response,
  )

  assert.equal(response.statusCode, 503)
  assert.match(response.body.error, /not configured/)
})

test('contact endpoint reports provider failures without exposing provider data', async () => {
  const response = createResponse()
  const handler = createContactHandler({
    env: validEnvironment,
    fetchImpl: async () => ({ ok: false, status: 401 }),
    logger: { error() {} },
  })

  await handler(
    createRequest({
      body: {
        name: 'Alex',
        email: 'alex@example.com',
        message: 'Hello',
      },
    }),
    response,
  )

  assert.equal(response.statusCode, 502)
  assert.doesNotMatch(JSON.stringify(response.body), /test-api-key/)
})
