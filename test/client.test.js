import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createClient, APIError} from '../index.js';
const config = {baseURL:'https://example.com/v1',apiKey:'test',model:'demo'};
const messages = [{role:'user',content:'Hello'}];
test('sends request and extracts text', async () => {
 const client = createClient({...config,fetchImpl:async (url,options)=>{assert.equal(url.href,'https://example.com/v1/chat/completions');assert.equal(JSON.parse(options.body).model,'demo');return Response.json({choices:[{message:{content:'Hi'}}]});}});
 assert.deepEqual(await client.chat(messages),{text:'Hi',usage:null});
});
test('handles HTTP errors',async()=>{const client=createClient({...config,fetchImpl:async()=>new Response('',{status:429})});await assert.rejects(client.chat(messages),e=>e instanceof APIError && e.status===429);});
test('rejects invalid messages',async()=>{await assert.rejects(createClient(config).chat([]),TypeError);});
test('requires HTTPS',()=>assert.throws(()=>createClient({...config,baseURL:'http://example.com'}),TypeError));
test('rejects malformed responses',async()=>{await assert.rejects(createClient({...config,fetchImpl:async()=>Response.json({})}).chat(messages),/Unexpected/);});
