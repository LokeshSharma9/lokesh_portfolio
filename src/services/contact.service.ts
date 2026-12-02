import type { ContactInput } from '../utils/contact';
export async function sendContact(input: ContactInput) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(15000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.sent !== true)
    throw new Error(
      body?.error || 'The message could not be sent. Please try direct email.',
    );
}
