import type { IncomingMessage, ServerResponse } from 'node:http';
import { createHmac } from 'node:crypto';
import { contactSchema } from '../src/utils/contact';
type Request = IncomingMessage & { body?: unknown };
const limitScript =
  "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
export default async function handler(req: Request, res: ServerResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const reply = (status: number, body: object) => {
    res.statusCode = status;
    res.end(JSON.stringify(body));
  };
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, { error: 'Method not allowed.' });
  }
  if (
    !req.headers['content-type']?.toLowerCase().startsWith('application/json')
  )
    return reply(415, { error: 'Expected JSON.' });
  if (Number(req.headers['content-length']) > 12000)
    return reply(413, { error: 'Message is too large.' });
  let raw: unknown;
  try {
    if (req.body !== undefined)
      raw = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    else {
      let buffer = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        buffer += chunk;
        if (buffer.length > 12000)
          return reply(413, { error: 'Message is too large.' });
      }
      raw = JSON.parse(buffer);
    }
  } catch {
    return reply(400, { error: 'Invalid submission.' });
  }
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success || parsed.data.companyWebsite)
    return reply(400, { error: 'Please check the form and try again.' });
  const {
    RESEND_API_KEY,
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
    CONTACT_RATE_SECRET,
  } = process.env;
  if (
    !RESEND_API_KEY ||
    !CONTACT_FROM_EMAIL ||
    !CONTACT_TO_EMAIL ||
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN ||
    !CONTACT_RATE_SECRET
  )
    return reply(503, {
      error: 'Thank you for reaching out.',
    });
  const ip = String(
    req.headers['x-vercel-forwarded-for'] ||
      req.socket.remoteAddress ||
      'unknown',
  )
    .split(',')[0]
    .trim();
  const digest = createHmac('sha256', CONTACT_RATE_SECRET)
    .update(ip)
    .digest('hex');
  try {
    const limit = await fetch(UPSTASH_REDIS_REST_URL, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + UPSTASH_REDIS_REST_TOKEN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        'EVAL',
        limitScript,
        1,
        'portfolio:contact:' + digest,
        '3600',
      ]),
      signal: AbortSignal.timeout(3500),
    });
    const count = await limit.json();
    if (!limit.ok || typeof count.result !== 'number')
      throw new Error('Rate limit unavailable');
    if (count.result > 5) {
      res.setHeader('Retry-After', '3600');
      return reply(429, {
        error: 'Too many messages. Try again later or use direct email.',
      });
    }
    const { name, email, subject, message } = parsed.data;
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key':
          'portfolio/' +
          createHmac('sha256', CONTACT_RATE_SECRET)
            .update(JSON.stringify(parsed.data))
            .digest('hex'),
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject:
          'Portfolio: ' + subject.replace(/[\r\n\u0000-\u001f\u007f]/g, ' '),
        text: 'From ' + name + ' <' + email + '>\n\n' + message,
      }),
      signal: AbortSignal.timeout(8000),
    });
    const result = await emailResponse.json();
    if (!emailResponse.ok || !result.id)
      throw new Error('Email provider rejected the request');
    return reply(200, { sent: true });
  } catch {
    return reply(502, {
      error:
        'The email service could not accept your message. Please try again or use direct email.',
    });
  }
}
