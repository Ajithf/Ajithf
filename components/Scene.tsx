'use client';
import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function rng(seed:number){return ()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};}
function Stars({motion}:{motion:boolean}){const ref=useRef<THREE.Points>(null);useFrame((state,dt)=>{if(ref.current&&motion){ref.current.rotation.y+=dt*.015;ref.current.position.x=THREE.MathUtils.lerp(ref.current.position.x,state.pointer.x*.2,.05)}});const data=useMemo(()=>{const r=rng(18);return new Float32Array(Array.from({length:1300*3},(_,i)=>(r()-.5)*(i%3===2?15:24)));},[]);return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data,3]}/></bufferGeometry><pointsMaterial color="#8bbaef" size={.024} transparent opacity={.65} sizeAttenuation depthWrite={false}/></points>}
function Orbit({radius,color,rotation,opacity=.35}:{radius:number,color:string,rotation:[number,number,number],opacity?:number}){return <mesh rotation={rotation}><torusGeometry args={[radius,.008,6,160]}/><meshBasicMaterial color={color} transparent opacity={opacity}/></mesh>}
function Globe({color}:{color:string}){
 const coords=useMemo(()=>{const r=rng(91);const arr=[];for(let i=0;i<1700;i++){const u=r()*2-1,a=r()*Math.PI*2,rad=1.82+0.04*r();const s=Math.sqrt(1-u*u);arr.push(rad*s*Math.cos(a),rad*u,rad*s*Math.sin(a));}return new Float32Array(arr);},[]);
 return <group><mesh><sphereGeometry args={[1.79,56,40]}/><meshStandardMaterial color="#07182b" roughness={.48} metalness={.75}/></mesh>
 <mesh><icosahedronGeometry args={[1.8,3]}/><meshBasicMaterial color={color} wireframe transparent opacity={.15}/></mesh>
 <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[coords,3]}/></bufferGeometry><pointsMaterial color={color} size={.027} transparent opacity={.85} depthWrite={false}/></points>
 {Array.from({length:7},(_,i)=><Orbit key={i} radius={1.98+i*.15} rotation={[Math.PI*(.12+i*.12),Math.PI*(i*.24),0]} color={color} opacity={i===2?.65:.18}/>)}
 <mesh scale={1.11}><sphereGeometry args={[1.8,40,28]}/><meshBasicMaterial color={color} transparent opacity={.028} side={THREE.BackSide}/></mesh>
 </group>;
}
function Neural({color,motion}:{color:string,motion:boolean}){
 const nodes=useMemo(()=>{const random=rng(62);return Array.from({length:45},(_,i)=>new THREE.Vector3((i%5-2)*.83,(Math.floor(i/5)%3-1)*.8+(random()-.5)*.15,(Math.floor(i/15)-1)*.8+(random()-.5)*.2));},[]);
 const lines=useMemo(()=>{const a:number[]=[];nodes.forEach((v,i)=>nodes.slice(i+1).forEach(w=>{if(v.distanceTo(w)<1.05)a.push(...v.toArray(),...w.toArray())}));return new Float32Array(a);},[nodes]);
 const pulse=useRef<THREE.Mesh>(null);useFrame(st=>{if(pulse.current&&motion){const t=st.clock.elapsedTime*.7;const index=Math.floor(t)%nodes.length;const next=(index+1)%nodes.length;pulse.current.position.copy(nodes[index]).lerp(nodes[next],t%1)}});return <group><mesh ref={pulse}><sphereGeometry args={[.09,12,12]}/><meshBasicMaterial color="#ffffff"/></mesh><lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines,3]}/></bufferGeometry><lineBasicMaterial color={color} transparent opacity={.38}/></lineSegments>{nodes.map((n,i)=><mesh key={i} position={n}><sphereGeometry args={[i%5===0?.105:.055,12,12]}/><meshStandardMaterial color="#d5e8ff" emissive={color} emissiveIntensity={.85} roughness={.2}/></mesh>)}<Orbit radius={2.6} color={color} rotation={[.4,.5,0]}/><Orbit radius={2.75} color={color} rotation={[1.2,-.4,0]}/></group>
}
function Finance({color}:{color:string}){
 const heights=[.65,1.13,.9,1.56,1.34,1.9,1.64,2.1,2.36,2.15,2.82,2.5]; 
 return <group position={[0,-.55,0]} rotation={[0,-.36,0]}>{heights.map((h,i)=><group key={i} position={[(i-5.5)*.32,h/2-1.05,0]}><mesh><boxGeometry args={[.18,h,.42]}/><meshStandardMaterial color={i%3===0?"#577b90":color} emissive={color} emissiveIntensity={i%3===0?.08:.24} metalness={.65} roughness={.22}/></mesh><mesh><boxGeometry args={[.184,h+.01,.425]}/><meshBasicMaterial color={color} wireframe transparent opacity={.35}/></mesh></group>)}<gridHelper args={[5,18,"#748591","#294353"]} position={[0,-1.08,0]}/><Orbit radius={2.9} rotation={[Math.PI/2,0,0]} color={color}/></group>
}
function Timeline({color}:{color:string}){
 return <group>{[0,1,2,3].map(i=><group key={i} position={[i*.95-1.45,Math.sin(i)*.55-.5,0]}><mesh rotation={[.2,i*.2,.1]}><octahedronGeometry args={[.43]}/><meshStandardMaterial color="#15253d" metalness={.6} roughness={.22}/></mesh><mesh rotation={[.2,i*.2,.1]}><octahedronGeometry args={[.46]}/><meshBasicMaterial color={color} wireframe transparent opacity={.8}/></mesh><Orbit radius={.64} color={color} rotation={[.4,.3,0]} opacity={.75}/></group>)}<mesh position={[0,0,-.25]} rotation={[0,0,.1]}><boxGeometry args={[4.2,.015,.015]}/><meshBasicMaterial color={color} transparent opacity={.5}/></mesh><Orbit radius={2.5} color={color} rotation={[1.1,.2,0]}/></group>
}
function Projects({color}:{color:string}){return <group>{[-1,1].map((v,i)=><group key={v} position={[v*1.02,0,i*.35]} rotation={[.15,v*.28,.15*v]}><mesh><boxGeometry args={[1.25,1.8,.15]}/><meshStandardMaterial color="#0e2631" roughness={.15} metalness={.75}/></mesh><mesh><boxGeometry args={[1.26,1.81,.16]}/><meshBasicMaterial color={color} wireframe transparent opacity={.8}/></mesh>{Array.from({length:8},(_,j)=><mesh key={j} position={[(j%4-1.5)*.24,Math.floor(j/4)*.5-.25,.1]}><boxGeometry args={[.11,.25+.1*(j%3),.02]}/><meshBasicMaterial color={color} transparent opacity={.38+j*.06}/></mesh>)}</group>)}<Orbit radius={2.65} color={color} rotation={[.7,0,0]} opacity={.65}/><Orbit radius={2.75} color={color} rotation={[1.2,.6,0]}/></group>}
function Core({color}:{color:string}){return <group><mesh><icosahedronGeometry args={[1.15,1]}/><meshStandardMaterial color="#18364e" emissive={color} emissiveIntensity={.25} roughness={.18} metalness={.65}/></mesh><mesh><icosahedronGeometry args={[1.18,1]}/><meshBasicMaterial color={color} wireframe transparent opacity={.75}/></mesh>{Array.from({length:6},(_,i)=><Orbit key={i} radius={1.45+i*.21} color={color} rotation={[.2+i*.45,i*.7,0]} opacity={.16+i*.06}/>)}</group>}
function CameraRig({zone,motion}:{zone:string,motion:boolean}){const target=useMemo(()=>new THREE.Vector3(),[]);useFrame((state,dt)=>{const sceneIndex=['gateway','journey','ai','finance','projects','assistant','contact'].indexOf(zone);target.set(Math.sin(sceneIndex*.9)*.65+(motion?state.pointer.x*.22:0),Math.cos(sceneIndex*.65)*.35,zone==='ai'?6.7:zone==='finance'?7.8:7.2);if(motion)state.camera.position.lerp(target,1-Math.exp(-3*dt));else state.camera.position.copy(target);state.camera.lookAt(0,0,0)});return null}
function World({zone,color,motion}:{zone:string,color:string,motion:boolean}){
 const g=useRef<THREE.Group>(null);const t=useRef(0);
 useFrame((state,delta)=>{if(!g.current)return;if(motion){t.current+=Math.min(delta,.05);g.current.rotation.y=THREE.MathUtils.lerp(g.current.rotation.y,t.current*.15+state.pointer.x*.25,.06);g.current.rotation.x=THREE.MathUtils.lerp(g.current.rotation.x,-state.pointer.y*.21+.03,.06);g.current.position.y=Math.sin(t.current*.65)*.09;}});
 return <group ref={g}>{zone==="gateway"||zone==="contact"?<Globe color={color}/>:zone==="journey"?<Timeline color={color}/>:zone==="ai"?<Neural color={color} motion={motion}/>:zone==="finance"?<Finance color={color}/>:zone==="projects"?<Projects color={color}/>:<Core color={color}/>}</group>
}
export default function Scene({zone,color,motion,onUnsupported}:{zone:string,color:string,motion:boolean,onUnsupported:()=>void}){
 useEffect(()=>{const handler=(event:Event)=>{event.preventDefault();onUnsupported()};const el=document.querySelector('.scene-canvas canvas');el?.addEventListener('webglcontextlost',handler);return()=>el?.removeEventListener('webglcontextlost',handler)},[onUnsupported]);
 return <Canvas className="scene-canvas" dpr={[1,typeof window!=='undefined'&&window.innerWidth<800?1.15:1.6]} camera={{position:[0,0,7.2],fov:45}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}} frameloop={motion?'always':'demand'} fallback={<div className="fallback-orb"/>}>
 <ambientLight intensity={.8}/><directionalLight position={[4,4,5]} intensity={2.3} color="#8bd8ff"/><pointLight position={[-4,-1,2]} intensity={16} color={color}/><CameraRig zone={zone} motion={motion}/><Stars motion={motion}/><World zone={zone} color={color} motion={motion}/>
 </Canvas>
}
