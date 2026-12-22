import { answerQuestion } from '../../../lib/assistant.mjs';
import { generateGrounded } from '../../../lib/generative.ts';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  if (Number(request.headers.get('content-length')||0)>4096) return Response.json({error:'Question is too long.'},{status:413});
  let body: unknown;
  try { const raw=await request.text(); if(raw.length>4096) return Response.json({error:'Question is too long.'},{status:413}); body=JSON.parse(raw); } catch { return Response.json({error:'Invalid request.'},{status:400}); }
  const question=typeof body==='object' && body!==null && 'question' in body ? body.question : null;
  if(typeof question!=='string'||!question.trim()||question.length>400) return Response.json({error:'Enter a question of 1–400 characters.'},{status:400});
  const response=answerQuestion(question);
  const generated=await generateGrounded(question,response);
  return Response.json({...response,answer:generated||response.answer,mode:generated?'generative-grounded':'portfolio-retrieval'},{headers:{'Cache-Control':'no-store'}});
}
