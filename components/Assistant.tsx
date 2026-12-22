'use client';
import {useState} from 'react';
type Reply={answer:string,sources:{label:string,url:string}[],mode?:string};
const prompts=["What are Ajith's technical strengths?","How was fraud detection evaluated?","What does the sentiment project do?","How can I run the GitHub projects?"];
export default function Assistant(){
 const [question,setQuestion]=useState('');const [reply,setReply]=useState<Reply|null>(null);const [asked,setAsked]=useState('');const [loading,setLoading]=useState(false);const [error,setError]=useState('');
 async function ask(q:string){if(!q.trim()||loading)return;setLoading(true);setError('');setAsked(q);setReply(null);try{const res=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Unable to answer.');setReply(data);setQuestion('')}catch{setError('The guide is temporarily unavailable. Please use the linked repositories or try again.')}finally{setLoading(false)}}
 return <div className="assistant-shell">
  <div className="assistant-header"><div className="assistant-icon">✧</div><div><h3>Beyond · Portfolio guide</h3><small>Source-grounded retrieval assistant</small></div><span className="source-indicator"><i/> Portfolio sources</span></div>
  <div className="assistant-body" aria-live="polite"><div className="assistant-msg"><span className="mini-bot">✧</span><p>Hi, I'm Ajith's portfolio guide. Ask about his qualifications, projects, technical skills or how to reproduce his results.</p></div>{asked&&<div className="user-msg">{asked}</div>}{loading&&<p className="loading">Searching documented portfolio topics…</p>}{reply&&<div className="assistant-msg"><span className="mini-bot">✧</span><div><p>{reply.answer}</p>{reply.mode==='generative-grounded'&&<small>AI-generated summary; verify against the linked evidence.</small>}{reply.sources.length>0&&<div className="source-links">{reply.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}</div>}</div></div>}{error&&<p role="alert">{error}</p>}</div>
  <div className="prompt-list">{prompts.map(p=><button key={p} onClick={()=>ask(p)} disabled={loading}>{p}</button>)}</div>
  <form onSubmit={e=>{e.preventDefault();ask(question)}} className="ask-form"><label htmlFor="question" className="sr-only">Ask about Ajith</label><input id="question" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about my portfolio…" maxLength={400} autoComplete="off"/><button disabled={loading||!question.trim()} type="submit">Send</button></form>
  <p className="assistant-note">Default mode retrieves curated evidence. Generative response integration is optional and disabled unless configured. No account or conversation storage is required.</p>
 </div>
}
