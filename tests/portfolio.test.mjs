import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('contact confirms sends only after provider acceptance', async () => {
  const vite = await createServer({
    server: { middlewareMode: true, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    appType: 'custom',
  });
  const { default: handler } = await vite.ssrLoadModule('/api/contact.ts');
  const env = {
    RESEND_API_KEY: 'test',
    CONTACT_FROM_EMAIL: 'test@example.com',
    CONTACT_TO_EMAIL: 'dev@example.com',
    UPSTASH_REDIS_REST_URL: 'https://redis.example.com',
    UPSTASH_REDIS_REST_TOKEN: 'test',
    CONTACT_RATE_SECRET: 'test',
  };
  const previous = Object.fromEntries(
    Object.keys(env).map((key) => [key, process.env[key]]),
  );
  const originalFetch = globalThis.fetch;
  const submission = {
    name: 'Test Visitor',
    email: 'visitor@example.com',
    subject: 'Hello Lokesh',
    message: 'A sample portfolio message.',
    companyWebsite: '',
  };
  async function submit(body = submission, method = 'POST') {
    const headers = new Map();
    let result;
    const response = {
      statusCode: 0,
      setHeader: (key, value) => headers.set(key, value),
      end: (text) => {
        result = JSON.parse(text);
      },
    };
    await handler(
      {
        method,
        body,
        headers: { 'content-type': 'application/json' },
        socket: { remoteAddress: '127.0.0.1' },
      },
      response,
    );
    return [response.statusCode, result, headers];
  }
  try {
    Object.assign(process.env, env);
    assert.equal((await submit({ ...submission, email: 'invalid' }))[0], 400);
    assert.equal(
      (
        await submit({ ...submission, companyWebsite: 'https://example.com' })
      )[0],
      400,
    );
    assert.equal((await submit(submission, 'GET'))[0], 405);
    globalThis.fetch = async (url) =>
      Response.json(
        url === env.UPSTASH_REDIS_REST_URL
          ? { result: 6 }
          : { id: 'should-not-send' },
      );
    assert.equal((await submit())[0], 429);
    globalThis.fetch = async (url) =>
      url === env.UPSTASH_REDIS_REST_URL
        ? Response.json({ result: 1 })
        : Response.json({ message: 'failed' }, { status: 500 });
    assert.equal((await submit())[0], 502);
    globalThis.fetch = async (url, options) => {
      if (url === env.UPSTASH_REDIS_REST_URL)
        return Response.json({ result: 1 });
      assert.equal(JSON.parse(options.body).reply_to, submission.email);
      assert.ok(options.headers['Idempotency-Key']);
      return Response.json({ id: 'confirmed-email' });
    };
    const [status, body] = await submit();
    assert.equal(status, 200);
    assert.deepEqual(body, { sent: true });
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    await vite.close();
  }
});
