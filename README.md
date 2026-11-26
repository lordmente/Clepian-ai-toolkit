# Clepian AI Toolkit

An early-stage, dependency-free JavaScript client for OpenAI-compatible chat APIs. It aims to simplify provider integration for small teams and independent developers.

## Quick start

Requires Node.js 20 or later. Clone the repository and run `npm test`.

```js
import { createClient } from './index.js';
const client = createClient({
  baseURL: process.env.AI_BASE_URL,
  apiKey: process.env.AI_API_KEY,
  model: process.env.AI_MODEL
});
const { text } = await client.chat([{ role: 'user', content: 'Hello' }]);
console.log(text);
```

Set the three environment variables and run `node examples/chat.js`. Use a trusted HTTPS provider's API base URL (including `/v1` if required). Keep API keys server-side; never commit them. Requests send message content to the configured provider. The client rejects redirects, applies a timeout, and reports HTTP errors without including response bodies.

## Scope

Version 0.1.0 supports non-streaming text chat with OpenAI-compatible endpoints. Native Anthropic endpoints, streaming, tools and automatic retries are not implemented. Tests use mocked HTTP responses; live provider compatibility has not been verified.

## Contributing

Issues and pull requests are welcome. Include tests for changes and avoid submitting secrets or personal data. Run `npm test` before submitting.

## License

MIT.
