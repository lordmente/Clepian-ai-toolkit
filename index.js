export class APIError extends Error {
  constructor(status) { super(`AI API returned HTTP ${status}`); this.name = 'APIError'; this.status = status; }
}
export function createClient({ baseURL, apiKey, model, timeoutMs = 30000, fetchImpl = globalThis.fetch }) {
  const url = new URL(baseURL.replace(/\/+$/, '') + '/chat/completions');
  if (url.protocol !== 'https:') throw new TypeError('HTTPS is required');
  if (!apiKey || !model) throw new TypeError('apiKey and model are required');
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0) throw new TypeError('Invalid timeout');
  return { async chat(messages) {
    if (!Array.isArray(messages) || !messages.length || messages.some(m => !m || !['system','user','assistant'].includes(m.role) || typeof m.content !== 'string')) throw new TypeError('Invalid messages');
    const response = await fetchImpl(url, { method: 'POST', redirect: 'error', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({model, messages: messages.map(({role,content}) => ({role,content}))}), signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) throw new APIError(response.status);
    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string') throw new Error('Unexpected API response');
    return { text, usage: data.usage ?? null };
  }};
}
