import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../v2/motion/useReducedMotion'

// Shared lifecycle for decorative brand motion and the updates card track.
// One semantic group is measured; repeats are presentation-only.
export function useLoopMovement(identity:string, rtl:boolean, mobileManual=false, speed=32){
 const viewport=useRef<HTMLDivElement>(null),track=useRef<HTMLDivElement>(null),group=useRef<HTMLDivElement>(null)
 const reduced=useReducedMotion(),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false)
 const [copies,setCopies]=useState(0),[near,setNear]=useState(false),[inView,setInView]=useState(false),[visible,setVisible]=useState(!document.hidden)
 const [mobile,setMobile]=useState(()=>window.matchMedia('(max-width:767px)').matches)
 const saveData=Boolean((navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData)
 const staticMotion=reduced||saveData,manual=staticMotion||(mobileManual&&mobile)
 useEffect(()=>{
  const query=window.matchMedia('(max-width:767px)'),resize=()=>setMobile(query.matches),visibility=()=>setVisible(!document.hidden)
  query.addEventListener('change',resize);document.addEventListener('visibilitychange',visibility)
  const onScreen=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.02})
  const preload=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{rootMargin:'180px'})
  if(viewport.current){onScreen.observe(viewport.current);preload.observe(viewport.current)}
  return()=>{query.removeEventListener('change',resize);document.removeEventListener('visibilitychange',visibility);onScreen.disconnect();preload.disconnect()}
 },[])
 useLayoutEffect(()=>{
  const element=viewport.current,content=track.current,original=group.current
  if(!element||!content||!original)return
  const measure=()=>{
   const width=original.getBoundingClientRect().width
   if(!width)return
   content.style.setProperty('--v3-loop-distance',width+'px')
   content.style.setProperty('--v3-loop-duration',width/speed+'s')
   content.style.setProperty('--v3-loop-sign',rtl?'1':'-1')
   setCopies(manual?0:Math.max(1,Math.ceil(element.clientWidth/width)))
  }
  measure();const observer=new ResizeObserver(measure);observer.observe(element);observer.observe(original)
  return()=>observer.disconnect()
 },[identity,rtl,manual,speed])
 const running=!manual&&!paused&&!hovered&&!focused&&visible&&inView
 return {viewport,track,group,copies,paused,setPaused,setHovered,setFocused,running,near,manual,staticMotion,
  state:manual?'manual':!visible||!inView?'offscreen':running?'running':'paused'}
}
