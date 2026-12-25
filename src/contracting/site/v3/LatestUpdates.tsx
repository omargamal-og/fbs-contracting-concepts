import { Link } from 'react-router-dom'
import type { HomepageView, NewsView } from '../v2/content/model'
import { type V3Copy } from './content'
import { Arrow, PlaybackIcon } from './icons'
import { V3Image } from './Image'
import { useLoopMovement } from './useLoopMovement'
import { OFFICIAL_LINKEDIN } from './upgradeContent'
import { homepageUpdates, type UpdateCard } from './updatesModel'

export function NewsSection({t,data,onOpen}:{t:V3Copy;data:HomepageView;onOpen?:(news:NewsView)=>void}){
 const ar=data.language==='ar',cards=homepageUpdates(data),realNews=data.news.length>0
 const title=realNews?t.newsTitle:ar?'من مشاريعنا':'Project Highlights'
 const loop=useLoopMovement(data.language+':'+cards.map(card=>card.id).join(','),ar,true,32)
 const {viewport,track,group}=loop
 function card(item:UpdateCard,duplicate:boolean){return <article className="v3-update-card" key={item.id} id={!duplicate&&item.kind==='news'?'story-'+item.id:undefined} dir={ar?'rtl':'ltr'}>
  <Link className="v3-update-card-link" to={item.to} tabIndex={duplicate?-1:0} onClick={event=>{if(item.news&&onOpen&&!duplicate&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onOpen(item.news)}}}>
   <div className="v3-update-image">{item.image?<V3Image media={item.image} alt={duplicate?'':item.title}/>:<span aria-hidden="true">FBS CONTRACTING</span>}{item.visualization&&<small>{ar?'تصور معماري':'Architectural visualization'}</small>}</div>
   <div className="v3-update-copy"><span className="v3-update-category">{item.category}</span><h3>{item.title}</h3><p>{item.excerpt}</p><span className="v3-update-action">{item.kind==='project'?t.viewProject:t.readArticle}<Arrow/></span></div>
  </Link>
 </article>}
 return <section className="v3-section v3-updates-section" id="v3-news" aria-labelledby="v3-news-title" data-content-kind={realNews?'news':'project-highlights'}>
  <div className="v3-updates-header"><div><p className="v3-eyebrow">FBS / {realNews?'NEWS':'PROJECT HIGHLIGHTS'}</p><h2 id="v3-news-title">{title}</h2><p>{realNews?(ar?'آخر أخبار ومستجدات FBS للمقاولات.':'News and updates from FBS Contracting.'):(ar?'اكتشف مجموعة من مشاريعنا السكنية والتجارية.':'Explore a selection of our residential and commercial projects.')}</p></div>
   <div className="v3-updates-controls"><a href={OFFICIAL_LINKEDIN} target="_blank" rel="noopener noreferrer">{ar?'تابعنا على LinkedIn':'Follow on LinkedIn'}<Arrow/></a>{!loop.manual&&<button type="button" aria-pressed={loop.paused} aria-label={ar?(loop.paused?'تشغيل حركة البطاقات':'إيقاف حركة البطاقات'):(loop.paused?'Play card animation':'Pause card animation')} onClick={()=>loop.setPaused(value=>!value)}><PlaybackIcon paused={loop.paused}/></button>}</div>
  </div>
  <div ref={viewport} className="v3-updates-viewport" role="region" aria-label={title} data-loop-state={loop.state} data-manual={loop.manual} onMouseEnter={()=>loop.setHovered(true)} onMouseLeave={()=>loop.setHovered(false)} onFocusCapture={()=>loop.setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null)){loop.setFocused(false);viewport.current?.scrollTo({left:0,behavior:'instant'})}}}>
   <div ref={track} className="v3-updates-track" data-running={loop.running}>
    <div ref={group} className="v3-updates-group" data-updates-original>{cards.map(item=>card(item,false))}</div>
    {Array.from({length:loop.copies},(_,index)=><div className="v3-updates-group" aria-hidden="true" key={index} data-updates-copy>{cards.map(item=>card(item,true))}</div>)}
   </div>
  </div>
  {!cards.length&&<p className="v3-updates-empty"><a href={OFFICIAL_LINKEDIN} target="_blank" rel="noopener noreferrer">{t.newsEmptyNote}</a></p>}
 </section>
}
