import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { SiteLanguage } from '../i18n/types'
import type { HomepageView, NewsView, StatisticView } from '../v2/content/model'
import { gsap, useGSAP } from '../v2/motion/gsap'
import { useReducedMotion } from '../v2/motion/useReducedMotion'
import { contractingPath } from '../config/site'
import { MEDIA, V3_BASE, type V3Copy } from './content'
import { Arrow } from './icons'
import { V3Image } from './Image'
import { timing } from './motion'
import { premiumCopy } from './premiumCopy'
import { ProcessFilm } from './ProcessFilm'
import { OFFICIAL_LINKEDIN, upgradeCopy } from './upgradeContent'
import { completionCopy } from './completionCopy'
import { ImpactFigures } from './ImpactFigures'
import type { V3HomepageView } from './useHomepageContent'
export function CompanySection({t,data}:{t:V3Copy;data:HomepageView}){
 const p=premiumCopy(data.language)
 return <section className="v3-section v3-company-section" id="v3-company" aria-labelledby="v3-company-title"><div className="v3-shell v3-company-shell">
  <div className="v3-company-visual" data-v3-mask><V3Image src={MEDIA+'construction-perspective.webp'} alt={t.serviceVisual} parallax/><div className="v3-visual-label"><span className="v3-label-dot"/>{t.stockShort}</div></div>
  <div className="v3-company-copy"><div className="v3-company-heading" data-v3-stagger><p className="v3-eyebrow">{t.nav.whoWeAre}</p><h2 id="v3-company-title">{t.aboutTitle}</h2></div><div data-v3-stagger><p className="v3-lead">{data.company.summary||t.about}</p><Link className="v3-button v3-button-outline" to={contractingPath('about/who-we-are')+'?lang='+data.language}>{data.language==='ar'?'عن FBS للمقاولات':'About FBS Contracting'}<Arrow/></Link><p className="v3-company-principles">{p.principles}</p></div></div>
 </div></section>
}
const serviceImages=['company-collaboration.webp','expertise-groundwork.webp','hero-02-poster.jpg','construction-structure.webp','construction-background.webp']
export function ExpertiseSection({t,data}:{t:V3Copy;data:HomepageView}){
 const [selected,setSelected]=useState(0),root=useRef<HTMLElement>(null),reduced=useReducedMotion()
 const services=data.services.length?data.services:t.services.map((title,index)=>({id:String(index),title,summary:''}))
 const index=selected%services.length,active=services[index]
 useGSAP(()=>{if(reduced)return;gsap.fromTo('.v3-service-scene',{opacity:0,x:18,scale:1.025},{opacity:1,x:0,scale:1,duration:timing.change,ease:timing.ease});gsap.fromTo('.v3-service-story',{opacity:0,y:12},{opacity:1,y:0,duration:timing.change,ease:timing.ease,delay:0.08})},{scope:root,dependencies:[index,t.expertise,reduced],revertOnUpdate:true})
 function key(event:KeyboardEvent<HTMLButtonElement>,number:number){let next:number;if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(number+1)%services.length;else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(number-1+services.length)%services.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=services.length-1;else return;event.preventDefault();setSelected(next);root.current?.querySelector<HTMLButtonElement>('#v3-service-'+next)?.focus()}
 return <section ref={root} className="v3-section v3-expertise-section" id="v3-expertise" aria-labelledby="v3-expertise-title"><div className="v3-shell v3-expertise-shell">
  <div className="v3-section-top" data-v3-reveal><div><p className="v3-eyebrow">{t.expertise}</p><h2 id="v3-expertise-title">{t.expertiseTitle}</h2></div><p className="v3-section-intro">{data.expertise.summary||t.servicesDescription}</p></div>
  <div className="v3-expertise-layout"><div className="v3-service-list" role="tablist" aria-label={t.capabilities} aria-orientation="vertical" data-v3-stagger>{services.map((service,number)=><button key={service.id} id={'v3-service-'+number} role="tab" aria-selected={number===index} tabIndex={number===index?0:-1} aria-controls="v3-service-panel" onMouseEnter={()=>setSelected(number)} onFocus={()=>setSelected(number)} onClick={()=>setSelected(number)} onKeyDown={event=>key(event,number)}><span className="v3-service-number">{String(number+1).padStart(2,'0')}</span><span>{service.title}</span><span className="v3-row-arrow"><Arrow/></span></button>)}</div>
   <div className="v3-service-panel" id="v3-service-panel" role="tabpanel" aria-labelledby={'v3-service-'+index} tabIndex={0}><div className="v3-service-scene">{index===0?<ProcessFilm t={t} language={data.language}/>:<V3Image src={MEDIA+serviceImages[index%serviceImages.length]} alt={t.serviceVisual}/>}<span className="v3-service-image-note">{t.stockShort}</span></div><div className="v3-service-story"><p className="v3-eyebrow">{t.capabilities}</p><h3>{active.title}</h3>{active.summary&&<p>{active.summary}</p>}<Link className="v3-link" to={contractingPath('contact')+'?lang='+data.language}>{t.serviceLink}<Arrow/></Link></div></div>
  </div>
 </div></section>
}
export function ImpactSection({t,data}:{t:V3Copy;data:V3HomepageView}){
 const stats:StatisticView[]=data.language==='en' ? [
  {id:'profile-projects',label:'Number of Projects',value:30,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
  {id:'profile-units',label:'Number of Units',value:3100,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
  {id:'profile-built-up-area',label:'Built-up Area',value:820000,unit:'m²',qualifier:'plus',divisor:1000,referenceDate:null},
  {id:'profile-team',label:'Team',value:150,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
 ] : [
  {id:'profile-projects',label:'عدد المشاريع',value:30,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
  {id:'profile-units',label:'عدد الوحدات',value:3100,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
  {id:'profile-built-up-area',label:'مساحة البناء',value:820000,unit:'م²',qualifier:'plus',divisor:1000,referenceDate:null},
  {id:'profile-team',label:'الفريق',value:150,unit:null,qualifier:'plus',divisor:1,referenceDate:null},
 ]
 return <section className="v3-section v3-impact-section" id="v3-impact" aria-labelledby="v3-impact-title"><div className="v3-shell v3-impact-shell"><div className="v3-impact-heading" data-v3-reveal><div><p className="v3-eyebrow">{t.impact}</p><h2 id="v3-impact-title">{t.impactTitle}</h2></div></div>
 <ImpactFigures stats={stats} language={data.language} draft={false}/>
 </div></section>
}export function WhySection({t,data}:{t:V3Copy;data:HomepageView}){
 const u=upgradeCopy(data.language),ar=data.language==='ar'
 const reasons=[
  {title:u.quality,description:u.qualityNote,image:'architectural-detail.webp',to:'quality'},
  {title:u.safety,description:u.safetyNote,image:'hero-02-poster.jpg',to:'safety'},
  {title:u.howWeDeliver,description:ar?'نهج متكامل، من تخطيط المشروع إلى التنفيذ.':'An integrated approach, from project planning to construction.',image:'construction-structure.webp',to:'delivery'},
 ]
 return <section className="v3-section v3-why-section" id="v3-why" aria-labelledby="v3-why-title"><div className="v3-why-shell">
  <div className="v3-section-top" data-v3-reveal><div><p className="v3-eyebrow">{u.ourApproach}</p><h2 id="v3-why-title">{t.nav.whyFbsContracting}</h2></div></div>
  <div className="v3-why-grid" data-v3-stagger>{reasons.map((reason,index)=><article key={reason.to}><div className="v3-why-image"><V3Image src={MEDIA+reason.image} alt={t.serviceVisual}/><span className="v3-visual-label">{t.stockShort}</span></div><div className="v3-why-copy"><span className="v3-why-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h3><Link to={V3_BASE+'/approach?lang='+data.language+'#'+reason.to}>{reason.title}<Arrow/></Link></h3><p>{reason.description}</p></div></article>)}</div>
  <div className="v3-why-responsibility" id="v3-sustainability" data-v3-reveal><h3>{t.sustainability}</h3><p>{data.sustainability.summary||t.sustainabilityContent.items.environmental.description}</p><Link className="v3-link" to={V3_BASE+'/approach?lang='+data.language+'#sustainability'}>{t.sustainabilityLink}<Arrow/></Link></div>
 </div></section>
}
export function NewsSection({t,data,onOpen}:{t:V3Copy;data:V3HomepageView;onOpen:(news:NewsView)=>void}){
 const u=upgradeCopy(data.language),c=completionCopy(data.language),news=data.news
 return <section className="v3-section v3-news-section" id="v3-news" aria-labelledby="v3-news-title"><div className="v3-shell v3-news-shell"><div className="v3-section-top" data-v3-reveal><div><p className="v3-eyebrow">{u.newsLabel}</p><h2 id="v3-news-title">{t.newsTitle}</h2></div>{news.length>0&&<a className="v3-link v3-news-source" href={OFFICIAL_LINKEDIN} target="_blank" rel="noopener noreferrer">{u.follow}<Arrow/></a>}</div>
  {news.length?<><div className={'v3-news-list'+(news.length===1?' is-single':'')} data-v3-stagger>{news.slice(0,4).map(item=><article key={item.id}><div className="v3-news-image" data-v3-mask><V3Image media={item.image} src={MEDIA+'hero-03-poster.jpg'} alt={item.title}/></div><div>{item.date&&<time dateTime={item.date}>{new Intl.DateTimeFormat(data.language,{dateStyle:'long'}).format(new Date(item.date+'T00:00:00Z'))}</time>}<h3>{item.title}</h3><p>{item.excerpt}</p><button className="v3-link" onClick={()=>onOpen(item)}>{t.readArticle}<Arrow/></button>{item.linkedinUrl&&<a className="v3-news-original" href={item.linkedinUrl} target="_blank" rel="noopener noreferrer">{t.originalPost}<Arrow/></a>}</div></article>)}</div><a className="v3-link v3-news-all" href={OFFICIAL_LINKEDIN} target="_blank" rel="noopener noreferrer">{c.newsMore}<Arrow/></a></>:<div className="v3-news-empty" data-v3-reveal><span className="v3-news-empty-mark" aria-hidden="true">in</span><div className="v3-news-empty-copy"><p className="v3-eyebrow">{u.newsSource}</p><p>{t.newsEmptyNote}</p></div><a className="v3-link" href={OFFICIAL_LINKEDIN} target="_blank" rel="noopener noreferrer">{u.follow}<Arrow/></a></div>}
 </div></section>
}export function ClosingSection({t,language}:{t:V3Copy;language:SiteLanguage}){return <section className="v3-section v3-closing-section" id="v3-connect" aria-labelledby="v3-closing-title"><div className="v3-shell v3-closing-shell"><div className="v3-closing-main" data-v3-reveal><p className="v3-eyebrow">{t.connect}</p><h2 id="v3-closing-title">{t.closingTitle}</h2><p>{t.closingNote}</p></div><Link className="v3-button" to={contractingPath('contact')+'?lang='+language}>{t.serviceLink}<Arrow/></Link></div></section>}
export function DetailDialog({t,title,children,onClose}:{t:V3Copy;title:string;children:ReactNode;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const node=dialog.current;if(!node)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';node.showModal();return()=>{node.close();document.body.style.overflow=previous}},[])
 return <dialog ref={dialog} className="v3-detail-dialog" aria-labelledby="v3-dialog-title" onClose={event=>{if(!event.currentTarget.open)onClose()}} onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close()}}><div className="v3-dialog-content"><button className="v3-dialog-close v3-icon-button" aria-label={t.closeDetails} onClick={()=>dialog.current?.close()}>×</button><p className="v3-eyebrow">{t.overview}</p><h2 id="v3-dialog-title">{title}</h2>{children}</div></dialog>
}
