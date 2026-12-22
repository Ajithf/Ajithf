import {profile,projects} from './content.mjs';
/** Seeded experiments; no private or third-party data. */
export function random(seed=17){return ()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
const sigmoid=x=>1/(1+Math.exp(-x));
const xor=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]];
export function trainXor(epochs=1000,rate=.7,seed=31,activation='sigmoid'){
 const r=random(seed), h=6, w=Array.from({length:h},()=>[(r()-.5)*4,(r()-.5)*4,(r()-.5)*2]),v=Array.from({length:h},()=> (r()-.5)*3);let b=0;
 const act=activation==='tanh'?Math.tanh:sigmoid, deriv=activation==='tanh'?y=>1-y*y:y=>y*(1-y);
 const forward=(x,y)=>{const hidden=w.map(a=>act(a[0]*x+a[1]*y+a[2]));return {hidden,p:sigmoid(hidden.reduce((s,n,i)=>s+n*v[i],b))}};
 const loss=[];for(let e=0;e<epochs;e++){let total=0;for(const [x,y,t] of xor){let {hidden,p}=forward(x,y);const d=p-t;total+=-(t*Math.log(Math.max(p,1e-12))+(1-t)*Math.log(Math.max(1-p,1e-12)));const dh=hidden.map((n,i)=>d*v[i]*deriv(n));for(let i=0;i<h;i++){v[i]-=rate*d*hidden[i];w[i][0]-=rate*dh[i]*x;w[i][1]-=rate*dh[i]*y;w[i][2]-=rate*dh[i]}b-=rate*d}if(e%Math.max(1,Math.floor(epochs/60))===0||e===epochs-1)loss.push(total/4)}
 return {loss,predictions:xor.map(([x,y,t])=>({x,y,target:t,...forward(x,y)})),weights:w,outputWeights:v,activation};
}
export function cluster(k=3,seed=9,steps=8){
 const r=random(seed),points=Array.from({length:60},(_,i)=>{const c=i%3;return [Math.max(0,Math.min(1,[.2,.77,.5][c]+(r()-.5)*.36)),Math.max(0,Math.min(1,[.23,.28,.78][c]+(r()-.5)*.36))]});
 let centroids=Array.from({length:k},()=>[r(),r()]);const closest=p=>centroids.reduce((best,c,i)=>Math.hypot(p[0]-c[0],p[1]-c[1])<Math.hypot(p[0]-centroids[best][0],p[1]-centroids[best][1])?i:best,0);
 for(let s=0;s<steps;s++){const groups=centroids.map(()=>[]);points.forEach(p=>groups[closest(p)].push(p));centroids=groups.map((g,i)=>g.length?[g.reduce((n,p)=>n+p[0],0)/g.length,g.reduce((n,p)=>n+p[1],0)/g.length]:centroids[i])}
 const labels=points.map(closest);return {points,centroids,labels,inertia:points.reduce((n,p,i)=>n+(p[0]-centroids[labels[i]][0])**2+(p[1]-centroids[labels[i]][1])**2,0)};
}
const docs=[...profile.education.map(e=>({title:e.title,text:[e.school,e.status,e.detail].join(' '),url:profile.source})),...profile.skills.map(e=>({title:e.name,text:e.tags.join(' ')+' '+e.detail,url:profile.source})),...projects.map(p=>({title:p.title,text:p.description+' '+p.stack.join(' ')+' '+p.methodology.join(' ')+' '+p.qualification,url:p.evidence}))];
const tokens=s=>s.toLowerCase().match(/[a-z0-9+#]+/g)||[];
const vocabulary=[...new Set(docs.flatMap(d=>tokens(d.title+' '+d.text)))];
const idf=vocabulary.map(w=>Math.log((docs.length+1)/(1+docs.filter(d=>tokens(d.title+' '+d.text).includes(w)).length))+1);
const vec=s=>{const words=tokens(s);return vocabulary.map((w,i)=>words.filter(t=>t===w).length*idf[i])};
const magnitude=v=>Math.hypot(...v);
export function searchEvidence(query){const q=vec(query.slice(0,600)),qm=magnitude(q);return docs.map(d=>{const v=vec(d.title+' '+d.text);return {...d,score:qm? q.reduce((n,x,i)=>n+x*v[i],0)/(qm*magnitude(v)||1):0}}).filter(d=>d.score>0).sort((a,b)=>b.score-a.score).slice(0,4)}
const skillEvidence=[...profile.skills.flatMap(s=>s.tags.map(tag=>({tag,url:profile.source}))),...projects.flatMap(p=>p.stack.map(tag=>({tag,url:p.repo}))),...profile.finance.map(tag=>({tag,url:profile.source}))];
const skillTerms=['Python','SQL','Java','C++','JavaScript','TypeScript','React','TensorFlow','PyTorch','scikit-learn','Pandas','NumPy','TF-IDF','Word2Vec','NLP','Git','GitHub Actions','Jupyter','Machine learning','Data analysis','Financial markets','Risk management','Quantitative reasoning','AWS','Azure','Docker','Kubernetes','Spark','Tableau','Power BI','MLOps'];
function hasTerm(s,t){return new RegExp('(^|[^a-z0-9])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^a-z0-9])','i').test(s)}
export function matchSkills(description){return skillTerms.filter(t=>hasTerm(description.slice(0,4000),t)).map(tag=>({tag,evidence:skillEvidence.find(s=>s.tag.toLowerCase()===tag.toLowerCase()||s.tag.toLowerCase().includes(tag.toLowerCase()))?.url||profile.skills.find(s=>s.name.toLowerCase()===tag.toLowerCase())&&profile.source||null}))}
export function navigationCommand(q){if(typeof q!=='string'||!/^\s*(?:open|show|navigate to|go to|take me to|visit|start|explore)\s+/i.test(q))return null;const s=q.toLowerCase();return /finance|quant|risk/.test(s)?'finance':/neural|clustering|laboratory|experiment|demo/.test(s)?'experiments':/project|github|fraud|sentiment/.test(s)?'projects':/education|journey|archive|qualification/.test(s)?'journey':/contact|connect|cv/.test(s)?'contact':/assistant|nexus|generative/.test(s)?'assistant':/gateway|home/.test(s)?'gateway':null}
export function financeRisk(weight=.5,shock=-.1,seed=19){
 const r=random(seed);const a=[],b=[];for(let i=0;i<60;i++){let common=(r()-.5)*.11;a.push(common+(r()-.5)*.05+.005);b.push(common*.65+(r()-.5)*.085+.003)}
 const mean=v=>v.reduce((s,x)=>s+x,0)/v.length,sd=v=>Math.sqrt(mean(v.map(x=>(x-mean(v))**2)));
 const corr=mean(a.map((x,i)=>(x-mean(a))*(b[i]-mean(b))))/(sd(a)*sd(b));const returns=a.map((x,i)=>weight*x+(1-weight)*b[i]);const path=[100];returns.forEach(x=>path.push(path.at(-1)*(1+x)));const sorted=[...returns].sort((a,b)=>a-b);
 return {correlation:corr,volatility:sd(returns)*Math.sqrt(12),historicalQuantile:sorted[2],shockValue:100*(1+weight*shock+(1-weight)*shock*.6),path,anomalies:returns.map((x,i)=>({x,i})).filter(({x})=>Math.abs(x-mean(returns))>1.8*sd(returns)).map(({i})=>i+1)}
}

export function explainConcept(question,level='beginner'){
 if(!/^\s*(explain|what is|how does)\s+/i.test(question))return null;
 const topic=[['backpropagation','A neural network makes a prediction, measures its mistake, and adjusts connections to reduce future mistakes. Explore this in the XOR laboratory.','Backpropagation applies the chain rule to compute gradients of the loss with respect to each weight. The XOR laboratory combines binary cross-entropy, a sigmoid output, and gradient descent over four training examples.'],['gradient descent','Gradient descent adjusts model parameters in the direction that reduces prediction error.','Gradient descent updates parameters with w ← w − η∇L(w), using an objective gradient and learning rate η. Too large a step can destabilise convergence.'],['cosine similarity','Cosine similarity measures how closely two vectors point in the same direction.','Cosine similarity is the dot product divided by both Euclidean norms. The retrieval laboratory uses sparse TF-IDF vectors; this is not a neural semantic embedding.'],['retrieval','A retrieval system looks for relevant source passages before answering a question.','Retrieval-augmented generation ranks external evidence, then passes selected source text to a model under grounded instructions. This preview provides local retrieval; the optional server model is not enabled.'],['k-means','K-means sorts points into groups by repeatedly moving group centres closer to their assigned points.','K-means alternates nearest-centroid assignment with centroid mean updates to minimise within-cluster squared distances. Initialisation affects its local optimum.']].find(t=>question.toLowerCase().includes(t[0]));
 return topic?'Educational explanation (not a claim about Ajith): '+topic[level==='advanced'?2:1]:null;
}
