import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { contractingPath } from '../config/site'
import { useLanguage } from '../i18n/useLanguage'
import type { SiteLanguage } from '../i18n/types'
import { gsap, useGSAP } from '../v2/motion/gsap'
import { useReducedMotion } from '../v2/motion/useReducedMotion'
import { V3_BASE, type V3Copy } from './content'
import { Arrow } from './icons'
import SharedMegaMenu, { type MenuPreviewItem } from './SharedMegaMenu'
import type { HomepageView, NewsView } from '../v2/content/model'
import { governancePolicies } from './navigationReadiness'
import { companyProfile, PROFILE_ASSETS } from './profileContent'
import { v3Brand } from './branding'

type Group='projects'|'company'|'governance'
type Panel=Group|'mobile'
export default function CenteredNavigation({t}:{t:V3Copy;data:HomepageView;onNews?:(item:NewsView)=>void}){
 const {language,setLanguage}=useLanguage(),reduced=useReducedMotion(),navigate=useNavigate(),location=useLocation()
 const ar=language==='ar',brand=v3Brand(language)
 const labels={home:ar?'الرئيسية':'Home',projects:ar?'المشاريع':'Projects',company:ar?'من نحن':'About Us',community:ar?'مجتمعي':'Community',support:ar?'الدعم':'Support',governance:ar?'الحوكمة المؤسسية':'Corporate Governance'}
 const localized=(path:string)=>{const url=new URL(path,window.location.origin);url.searchParams.set('lang',language);return url.pathname+url.search+url.hash}
 const [active,setActive]=useState<Panel|null>(null),[scrolled,setScrolled]=useState(false),[mobileGroup,setMobileGroup]=useState<Group>('projects')
 const [desktop,setDesktop]=useState(()=>window.matchMedia('(min-width:1100px)').matches)
 const isHomePage=location.pathname.replace(/\/+$/,'')===V3_BASE
 const root=useRef<HTMLElement>(null),panel=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement|null>(null)
 const closing=useRef<gsap.core.Tween|null>(null)
 const timer=useRef<number|null>(null),hoverRelease=useRef<number|null>(null),hoverBlocked=useRef(false),hovered=useRef(false),focusNext=useRef(false)
 const groups:Group[]=['projects','company','governance']
 const communityPath=V3_BASE+'/approach#social-responsibility',supportPath=contractingPath('contact')
 const destinations:Record<Group,string>={projects:V3_BASE+'/projects',company:V3_BASE+'/company',governance:V3_BASE+'/governance'}
 const visualization=ar?'تصور معماري':'Architectural visualization'
 const links:Record<Group,MenuPreviewItem[]>={
  projects:[
   {label:ar?'المشاريع السكنية':'Residential Projects',to:V3_BASE+'/projects?category=residential#directory',image:PROFILE_ASSETS+'projects/malfa-al-asala-riyadh.webp',caption:visualization},
   {label:ar?'المشاريع التجارية':'Commercial Projects',to:V3_BASE+'/projects?category=commercial#directory',image:PROFILE_ASSETS+'projects/king-abdullah-road-starbucks-riyadh.webp'},
  ],
  company:[
   {label:labels.company,to:V3_BASE+'/company#about',image:PROFILE_ASSETS+'projects/malfa-al-asala-riyadh.webp',caption:visualization},
   {label:ar?'إنجازاتنا':'Achievements',to:V3_BASE+'/company#achievements',image:PROFILE_ASSETS+'projects/nozol-al-dar-madinah.webp',caption:visualization},
   {label:ar?'أخبارنا':'Our News',to:V3_BASE+'/news',image:PROFILE_ASSETS+'projects/western-ring-road-starbucks-al-uraija.webp'},
  ],
  governance:governancePolicies.map(policy=>({label:policy[language],to:V3_BASE+'/governance#'+policy.slug,image:''})),
 }
 const resources=[
  {label:ar?'خدماتنا':'Our Services',to:V3_BASE+'/what-we-do#services'},
  {label:ar?'الوظائف':'Careers',to:contractingPath('careers')},
  {label:ar?'التدريب':'Training',to:contractingPath('training')},
  {label:ar?'تسجيل الموردين':'Supplier Registration',to:contractingPath('suppliers')},
 ]
 function close(restore=false,immediate=false){
  if(timer.current)clearTimeout(timer.current)
  hoverBlocked.current=true;if(hoverRelease.current)clearTimeout(hoverRelease.current);hoverRelease.current=window.setTimeout(()=>{hoverBlocked.current=false},250)
  const finish=()=>{setActive(null);if(restore)requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}
  closing.current?.kill()
  if(panel.current&&!reduced&&!immediate)closing.current=gsap.to(panel.current,{opacity:0,y:-3,duration:.12,ease:'power2.in',onComplete:finish})
  else finish()
 }
 function switchLanguage(next:SiteLanguage){
  if(next===language)return
  close(false,true);setLanguage(next);const query=new URLSearchParams(location.search);query.set('lang',next)
  navigate({pathname:location.pathname,search:'?'+query.toString(),hash:location.hash},{replace:true,preventScrollReset:true})
 }
 function open(group:Panel,button:HTMLButtonElement,focus=false,hover=false){
  closing.current?.kill();if(panel.current)gsap.set(panel.current,{clearProps:'opacity,transform'})
  if(timer.current)clearTimeout(timer.current)
  trigger.current=button;hovered.current=hover;focusNext.current=focus
  if(active===group&&focus){panel.current?.querySelector<HTMLElement>('a[href],button')?.focus({preventScroll:true});focusNext.current=false}
  setActive(group)
 }
 const escape=useEffectEvent((event:globalThis.KeyboardEvent)=>{if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();close(true)}})
 useEffect(()=>{const query=window.matchMedia('(min-width:1100px)');const sync=()=>setDesktop(query.matches);query.addEventListener('change',sync);return()=>query.removeEventListener('change',sync)},[])
 useEffect(()=>{const sync=()=>setScrolled(window.scrollY>50);sync();window.addEventListener('scroll',sync,{passive:true});return()=>window.removeEventListener('scroll',sync)},[])
 useLayoutEffect(()=>{
  if(!active)return
  const previous=document.body.style.overflow,padding=document.body.style.paddingRight,page=document.querySelector<HTMLElement>('[data-v3-page]'),header=root.current
  const positionMenu=()=>{
   if(!header)return
   header.style.setProperty('--v3-menu-top',header.getBoundingClientRect().bottom+'px')
   const utility=header.querySelector('[data-v3-group=governance]')?.getBoundingClientRect()
   if(utility)header.style.setProperty('--v3-governance-left',Math.max(24,Math.min(window.innerWidth-404,ar?utility.left:utility.right-380))+'px')
  }
  positionMenu();window.addEventListener('resize',positionMenu)
  if(panel.current)panel.current.scrollTop=0
  const scrollbar=window.innerWidth-document.documentElement.clientWidth
  if(scrollbar)document.body.style.setProperty('padding-right',scrollbar+'px')
  header?.style.setProperty('--v3-scrollbar',scrollbar+'px')
  document.body.style.setProperty('overflow','hidden');if(page)page.setAttribute('inert','')
  if(focusNext.current){requestAnimationFrame(()=>panel.current?.querySelector<HTMLElement>('a[href],button')?.focus({preventScroll:true}));focusNext.current=false}
  document.addEventListener('keydown',escape)
  return()=>{document.removeEventListener('keydown',escape);window.removeEventListener('resize',positionMenu);document.body.style.setProperty('overflow',previous);document.body.style.setProperty('padding-right',padding);header?.style.removeProperty('--v3-scrollbar');header?.style.removeProperty('--v3-menu-top');if(page)page.removeAttribute('inert')}
 },[active,ar])
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);if(hoverRelease.current)clearTimeout(hoverRelease.current);closing.current?.kill()},[])
 useGSAP(()=>{
  if(!active||reduced)return
  gsap.fromTo(panel.current,{opacity:.96,y:4},{opacity:1,y:0,duration:.16,ease:'power2.out'})
  gsap.fromTo('[data-v3-menu-link]',{opacity:.8,y:3},{opacity:1,y:0,duration:.16,stagger:.01,ease:'power2.out'})
 },{scope:root,dependencies:[active,language,reduced],revertOnUpdate:true})
 function keydown(event:KeyboardEvent<HTMLElement>){
  if((event.key==='ArrowLeft'||event.key==='ArrowRight')&&(event.target as HTMLElement).closest('[data-v3-nav-item]')){
   const items=Array.from(root.current?.querySelectorAll<HTMLElement>('[data-v3-nav-item]')??[]).filter(node=>node.getClientRects().length)
   const index=items.indexOf(document.activeElement as HTMLElement),delta=(event.key==='ArrowRight'?1:-1)*(ar?-1:1)
   if(index>=0){event.preventDefault();items[(index+delta+items.length)%items.length]?.focus()}
  }
  if(event.key==='Escape'&&active){event.preventDefault();close(true)}
  if(event.key==='Tab'&&active){const focusable=Array.from(root.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')??[]).filter(node=>node.getClientRects().length);const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus({preventScroll:true})}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus({preventScroll:true})}}
 }
 function follow(){close(false,true)}
 function navButton(group:Group){return <button type="button" key={group} className={group==='governance'?'v3-governance-trigger':undefined} data-v3-group={group} data-v3-nav-item aria-label={labels[group]} aria-haspopup="dialog" aria-expanded={active===group} aria-controls={active===group?'v3-mega-panel':undefined} aria-current={location.pathname.startsWith(destinations[group])?'location':undefined}
  onMouseEnter={event=>{if((!hoverBlocked.current||trigger.current!==event.currentTarget)&&window.matchMedia('(hover:hover)').matches)open(group,event.currentTarget,false,true)}}
  onClick={event=>active===group&&!hovered.current?close(true):open(group,event.currentTarget,true)}
  onKeyDown={event=>{if(event.key==='ArrowDown'){event.preventDefault();open(group,event.currentTarget,true)}}}>{labels[group]}<svg className="v3-nav-chevron" aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.2"/></svg></button>}
 function direct(label:string,path:string,current=false){return <Link to={localized(path)} data-v3-nav-item aria-current={current?'page':undefined} onClick={follow}>{label}</Link>}
 const currentGroup=active&&active!=='mobile'?active:mobileGroup
 const compact=active==='governance'&&desktop
 return <header ref={root} className={'v3-nav'+(isHomePage?' is-home':' is-inner')+(scrolled?' is-scrolled':'')+(active?' is-open':'')} onKeyDown={keydown} role={active?'dialog':undefined} aria-modal={active?true:undefined} aria-label={active?t.navigation:undefined}
  onMouseLeave={()=>{if(active&&window.matchMedia('(hover:hover)').matches)timer.current=window.setTimeout(()=>close(),240)}} onMouseEnter={()=>{if(timer.current)clearTimeout(timer.current)}}>
  <div className="v3-nav-inner">
   <Link to={localized(V3_BASE)} className="v3-logo" aria-label={brand.label} onClick={follow}><img src={brand.src} alt={brand.label} width={brand.width} height={brand.height} style={{aspectRatio:brand.width+'/'+brand.height}}/></Link>
   <nav className="v3-primary-nav" aria-label={t.navigation}>{direct(labels.home,V3_BASE,isHomePage)}{navButton('projects')}{navButton('company')}{direct(labels.community,communityPath,location.pathname===V3_BASE+'/approach'&&location.hash==='#social-responsibility')}{direct(labels.support,supportPath)}</nav>
   <div className="v3-nav-end">{navButton('governance')}<div className="v3-utility-actions">
    <a className="v3-utility-icon" href={'tel:'+companyProfile.contact.phone} aria-label={ar?'اتصل بفريق FBS للمقاولات':'Call FBS Contracting'}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 3 3 5-3 2c1.7 3.8 3.4 5.5 7 7l2-3 5 3c0 3-2 5-5 4C9 19 5 15 3 8 2 5 4 3 7 3Z"/></svg></a>
    <a className="v3-utility-icon" href={'mailto:'+companyProfile.contact.email} aria-label={ar?'راسل فريق FBS للمقاولات':'Email FBS Contracting'}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg></a>
   </div><div className="v3-language-switch" role="group" aria-label={ar?'لغة الموقع':'Website language'} dir="ltr"><button type="button" className="v3-language-option" lang="en" aria-pressed={language==='en'} onClick={()=>switchLanguage('en')}>EN</button><button type="button" className="v3-language-option" lang="ar" dir="rtl" aria-pressed={language==='ar'} onClick={()=>switchLanguage('ar')}>عربي</button></div><button type="button" className="v3-mobile-toggle" aria-label={active?t.close:t.menu} aria-expanded={!!active} aria-controls={active?'v3-mega-panel':undefined} onClick={event=>active?close(true):open('mobile',event.currentTarget,true)}><span/><span/></button></div>
  </div>
  {active&&<><div className="v3-menu-scrim" aria-hidden="true" onClick={()=>close(true)}/><div className={'v3-menu is-'+active+(compact?' v3-governance-menu':'')} id="v3-mega-panel" ref={panel}>
   <button type="button" className="v3-panel-close" aria-label={t.close} onClick={()=>close(true)}>×</button>
   {desktop&&active!=='mobile'?(compact?<div className="v3-compact-menu"><h2>{labels.governance}</h2><nav aria-label={labels.governance}>{links.governance.map((item,index)=><Link key={item.to} data-v3-menu-link to={localized(item.to)} onClick={follow}><span className="v3-compact-menu-icon" aria-hidden="true">{index===0?'◇':index===1?'▤':'◎'}</span><span>{item.label}</span><Arrow/></Link>)}</nav></div>:<SharedMegaMenu key={active+':'+language} title={labels[active]} items={links[active].map(item=>({...item,to:localized(item.to)}))} onFollow={follow}/>):<div className="v3-mobile-menu-content">
    <nav className="v3-mobile-direct" aria-label={t.navigation}>{direct(labels.home,V3_BASE,isHomePage)}{direct(labels.community,communityPath)}{direct(labels.support,supportPath)}</nav>
    <div className="v3-mobile-menu-groups" role="group" aria-label={ar?'أقسام الموقع':'Site sections'}>{groups.map(group=><button type="button" key={group} aria-pressed={currentGroup===group} onClick={()=>{setMobileGroup(group);if(active!=='mobile')setActive('mobile')}}>{labels[group]}</button>)}</div>
    <nav className="v3-mobile-menu-links" aria-label={labels[currentGroup]}>{links[currentGroup].map((item,index)=><Link key={item.to} to={localized(item.to)} onClick={follow} data-v3-menu-link><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><span>{item.label}</span><Arrow/></Link>)}</nav>
    <nav className="v3-mobile-resources" aria-label={ar?'خدمات وفرص':'Services and opportunities'}>{resources.map(item=><Link key={item.to} to={localized(item.to)} onClick={follow}>{item.label}<Arrow/></Link>)}</nav>
    <div className="v3-mobile-contacts"><a href={'tel:'+companyProfile.contact.phone} dir="ltr">{companyProfile.contact.phone}</a><a href={'mailto:'+companyProfile.contact.email} dir="ltr">{companyProfile.contact.email}</a></div>
   </div>}
  </div></>}
 </header>
}
