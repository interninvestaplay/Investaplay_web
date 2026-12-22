'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useEffect,useRef} from 'react';
import type {Group} from 'three';
function Shape() {
  const group=useRef<Group>(null);
  const pointer=useRef({x:0,y:0});
  useEffect(()=>{
    const move=(event:PointerEvent)=>{pointer.current={x:event.clientX/window.innerWidth-.5,y:event.clientY/window.innerHeight-.5};};
    window.addEventListener('pointermove',move,{passive:true});
    return ()=>window.removeEventListener('pointermove',move);
  },[]);
  useFrame(({clock})=>{
    if(!group.current)return;
    group.current.rotation.y+=(pointer.current.x*.42-group.current.rotation.y)*.035;
    group.current.rotation.x+=(pointer.current.y*.28-group.current.rotation.x)*.035;
    group.current.position.y=Math.sin(clock.elapsedTime*.8)*.07;
  });
  return <group ref={group}>
    <mesh position={[.38,1.04,0]} rotation={[.46,.34,-.32]}><torusGeometry args={[.88,.22,32,64]}/><meshStandardMaterial color="#ff5b30" roughness={.35}/></mesh>
    <mesh position={[-.78,.06,.65]} rotation={[.42,.52,.46]}><boxGeometry args={[.84,1.18,.7]}/><meshStandardMaterial color="#e8dfca"/></mesh>
    <mesh position={[.64,-.6,.33]} rotation={[.48,.48,.18]}><boxGeometry args={[1.46,.69,1.12]}/><meshStandardMaterial color="#252523" roughness={.75}/></mesh>
    <mesh position={[1.36,.19,.7]} rotation={[.48,0,-.52]}><cylinderGeometry args={[.33,.33,.96,40]}/><meshStandardMaterial color="#ff6035"/></mesh>
    <mesh position={[-.05,-1.18,0]} rotation={[.53,.36,.2]}><boxGeometry args={[2.6,.23,1.05]}/><meshStandardMaterial color="#ccc4b0"/></mesh>
  </group>;
}
export default function Scene() {
  return <Canvas dpr={[1,1.5]} camera={{position:[0,0,5.6],fov:42}} fallback={<div className="still"><i/><i/><i/><i/><i/></div>}><ambientLight intensity={1.95}/><directionalLight position={[-3,5,4]} intensity={3.2}/><Shape/></Canvas>;
}
