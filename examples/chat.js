import {createClient} from '../index.js';
const client = createClient({baseURL:process.env.AI_BASE_URL,apiKey:process.env.AI_API_KEY,model:process.env.AI_MODEL});
console.log((await client.chat([{role:'user',content:'Explain interoperability in one sentence.'}])).text);
