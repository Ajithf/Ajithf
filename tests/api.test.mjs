import test from 'node:test';
import assert from 'node:assert/strict';
import {POST} from '../app/api/assistant/route.ts';
const req=(body)=>new Request('http://localhost/api/assistant',{method:'POST',headers:{'content-type':'application/json'},body});
test('assistant API returns an answer with evidence and no-store',async()=>{const res=await POST(req(JSON.stringify({question:'How was fraud detection evaluated?'})));assert.equal(res.status,200);assert.equal(res.headers.get('cache-control'),'no-store');const j=await res.json();assert.match(j.answer,/82.63%/);assert.equal(j.mode,'portfolio-retrieval');assert.ok(j.sources.length)});
test('assistant API rejects malformed and empty request',async()=>{const res=await POST(req('{'));assert.equal(res.status,400);const r=await POST(req(JSON.stringify({question:''})));assert.equal(r.status,400)});
test('assistant API rejects excessive input',async()=>{const res=await POST(req(JSON.stringify({question:'a'.repeat(401)})));assert.equal(res.status,400);const r=await POST(req(JSON.stringify({question:'a'.repeat(4500)})));assert.equal(r.status,413)});
test('private contact data is not exposed',async()=>{const r=await POST(req(JSON.stringify({question:'contact email phone'})));const j=await r.json();assert.match(j.answer,/Private contact details are not exposed/);assert.doesNotMatch(JSON.stringify(j),/@gmail\.com|\+44/)});
