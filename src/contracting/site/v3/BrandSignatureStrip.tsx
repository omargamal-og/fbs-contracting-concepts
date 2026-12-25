import { useEffect, useRef, useState } from 'react'
import type { SiteLanguage } from '../i18n/types'
import { v3Brand } from './branding'
import { companyProfile, PROFILE_ASSETS } from './profileContent'
import { films } from './content'
import { PlaybackIcon } from './icons'
import { useLoopMovement } from './useLoopMovement'

export function BrandSignatureStrip({language}:{language:SiteLanguage}){
 const ar=language==='ar',brand=v3Brand(language),loop=useLoopMovement(language,ar,false,30)
 const {viewport,track,group:originalGroup}=loop
 const video=useRef<HTMLVideoElement>(null),[failed,setFailed]=useState(false)
 const showVideo=loop.near&&!loop.staticMotion&&!failed
 useEffect(()=>{
  const element=video.current;if(!element)return
  let active=true
  if(loop.running)void element.play().catch(()=>{if(active)setFailed(true)})
  else element.pause()
  return()=>{active=false;element.pause()}
 },[showVideo,loop.running])
 const group=(duplicate:boolean)=><>
  <img className="v3-brand-strip-logo" src={brand.src} width={brand.width} height={brand.height} alt={duplicate?'':brand.label} loading="lazy"/>
  <div className="v3-brand-strip-copy" lang="ar" dir="rtl"><p>{companyProfile.brand.heading.ar}</p><span>{companyProfile.mission.summary.ar}</span></div>
  <span className="v3-brand-strip-rule" aria-hidden="true"/>
  <div className="v3-brand-strip-copy" lang="en" dir="ltr"><p>{companyProfile.brand.heading.en}</p><span>{companyProfile.mission.summary.en}</span></div>
  <span className="v3-brand-strip-rule" aria-hidden="true"/>
 </>
 return <section className="v3-brand-strip" aria-label={ar?'هوية FBS للمقاولات':'FBS Contracting brand signature'} data-brand-state={loop.state} data-static={loop.staticMotion}>
  <img className="v3-brand-strip-media" src={PROFILE_ASSETS+'projects/malfa-al-asala-riyadh.webp'} alt="" loading="lazy" aria-hidden="true"/>
  {showVideo&&<video ref={video} className="v3-brand-strip-media" src={films[0].src} poster={films[0].poster} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" disablePictureInPicture onError={()=>setFailed(true)}/>}
  <div className="v3-brand-strip-overlay" aria-hidden="true"/>
  <div className="v3-brand-strip-controls"><span>FBS CONTRACTING</span>{!loop.staticMotion&&<button type="button" aria-pressed={loop.paused} onClick={()=>loop.setPaused(value=>!value)}><PlaybackIcon paused={loop.paused}/>{ar?(loop.paused?'استئناف الحركة':'إيقاف الحركة مؤقتًا'):(loop.paused?'Resume animation':'Pause animation')}</button>}</div>
  <div ref={viewport} className="v3-brand-strip-viewport" onMouseEnter={()=>loop.setHovered(true)} onMouseLeave={()=>loop.setHovered(false)}>
   <div ref={track} className="v3-brand-strip-track" data-running={loop.running}>
    <div ref={originalGroup} className="v3-brand-strip-group">{group(false)}</div>
    {Array.from({length:loop.copies},(_,index)=><div className="v3-brand-strip-group" aria-hidden="true" key={index}>{group(true)}</div>)}
   </div>
  </div>
  <p className="v3-brand-strip-note">{ar?'لقطات إنشاءات توضيحية؛ الصورة الثابتة تصور معماري.':'Illustrative construction footage; poster is an architectural visualization.'}</p>
 </section>
}
