export function rng(seed=71){return ()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
const tokenize=s=>(s.toLowerCase().match(/[a-z']+/g)||[]);
const corpus=[
 ['positive','i love this wonderful experience'],['positive','great service and excellent support'],['positive','happy with the amazing result'],['positive','this model works well and is useful'],['positive','fantastic performance really impressive'],['positive','delighted with the reliable product'],['positive','good quality and easy to use'],['positive','brilliant helpful clear results'],
 ['negative','i hate this awful experience'],['negative','terrible service and poor support'],['negative','unhappy with the disappointing result'],['negative','this model fails and is useless'],['negative','bad performance really frustrating'],['negative','annoyed with the unreliable product'],['negative','poor quality and hard to use'],['negative','broken confusing and disappointing']
];
export function sentiment(text){
 const counts={positive:{},negative:{}};const total={positive:0,negative:0};const vocabulary=new Set();
 for(const [label,s] of corpus)for(const word of tokenize(s)){vocabulary.add(word);counts[label][word]=(counts[label][word]||0)+1;total[label]++}
 let score={positive:Math.log(.5),negative:Math.log(.5)};const words=tokenize(text).filter(w=>vocabulary.has(w));
 for(const w of words)for(const label of ['positive','negative'])score[label]+=Math.log(((counts[label][w]||0)+1)/(total[label]+vocabulary.size));
 const probability=1/(1+Math.exp(score.negative-score.positive));
 return {probability,label:words.length===0?'Unknown':probability>.5?'Positive':probability<.5?'Negative':'Uncertain',recognized:[...new Set(words)],vocabulary:vocabulary.size,training:corpus.length}
}
export function fraudDataset(seed=71){const r=rng(seed);return Array.from({length:240},(_,i)=>{const amount=r(),velocity=r(),distance=r();const score=2.3*amount+3.1*velocity+2*distance-4.9+(r()-.5)*1.7;return {amount,velocity,distance,label:score>0?1:0,split:i<192?'train':'test'}})}
const sigmoid=x=>1/(1+Math.exp(-x));
export function trainFraud(seed=71){const rows=fraudDataset(seed),training=rows.filter(x=>x.split==='train'),test=rows.filter(x=>x.split==='test');let w=[0,0,0],b=0;for(let epoch=0;epoch<650;epoch++){let g=[0,0,0],gb=0;for(const row of training){const x=[row.amount,row.velocity,row.distance];const e=sigmoid(b+w.reduce((s,v,i)=>s+v*x[i],0))-row.label;g=g.map((v,i)=>v+e*x[i]);gb+=e}w=w.map((v,i)=>v-.45*g[i]/training.length);b-=.45*gb/training.length}
 const predict=(amount,velocity,distance)=>sigmoid(b+w[0]*amount+w[1]*velocity+w[2]*distance);let tp=0,tn=0,fp=0,fn=0;for(const x of test){const p=predict(x.amount,x.velocity,x.distance)>=.5;if(p&&x.label)tp++;else if(p)fp++;else if(x.label)fn++;else tn++}
 return {predict,weights:w,bias:b,metrics:{tp,tn,fp,fn,accuracy:(tp+tn)/test.length},rows}
}
export function simulate(seed=71,mu=.06,sigma=.18,months=12){const r=rng(seed);const n=200;const paths=Array.from({length:n},()=>{let v=100;const path=[v];for(let k=0;k<months;k++){const u=Math.max(r(),1e-8),z=Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r());v*=Math.exp((mu-sigma*sigma/2)/12+sigma/Math.sqrt(12)*z);path.push(v)}return path});const q=(a,p)=>a.sort((a,b)=>a-b)[Math.floor((a.length-1)*p)];return {paths,median:Array.from({length:months+1},(_,i)=>q(paths.map(x=>x[i]),.5)),low:Array.from({length:months+1},(_,i)=>q(paths.map(x=>x[i]),.05)),high:Array.from({length:months+1},(_,i)=>q(paths.map(x=>x[i]),.95)),loss:paths.filter(p=>p.at(-1)<100).length/n}}
