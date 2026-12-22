'use client';
import type {CSSProperties} from 'react';
export default function FallbackScene({zone,motion}:{zone:string,motion:boolean}){
 const isOrb=zone==='gateway'||zone==='contact'||zone==='assistant';
 return <div className={'css-world '+(motion?'animate':'still')+' css-'+zone} aria-hidden="true">
 {isOrb?<div className="css-orb"><div className="orb-surface"/>{[0,1,2,3].map(i=><i className="css-ring" key={i} style={{'--ring':i} as CSSProperties}/>)}<div className="satellite satellite-a"/><div className="satellite satellite-b"/></div>:
 zone==='finance'?<div className="css-bars">{[28,44,37,56,48,67,58,83,72,94].map((h,i)=><div className="css-bar" key={i} style={{height:h+'%','--i':i} as CSSProperties}><i/><b/></div>)}</div>:
 zone==='journey'?<div className="css-timeline">{[0,1,2,3].map(i=><div key={i} style={{'--i':i} as CSSProperties} className="css-node"><i/><b/></div>)}</div>:
 zone==='ai'?<div className="css-network">{Array.from({length:27},(_,i)=><div className="css-neuron" key={i} style={{'--x':i%3,'--y':Math.floor(i/3)%3,'--z':Math.floor(i/9)} as CSSProperties}/>)}</div>:
 <div className="css-projects">{[0,1].map(i=><div className="css-case" key={i} style={{'--i':i} as CSSProperties}><div>{Array.from({length:8},(_,j)=><i key={j} style={{height:(20+(j*17)%58)+'%'}}/>)}</div></div>)}</div>}
 </div>
}
