import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contractingPath } from '../config/site'
import LanguageProvider from '../i18n/LanguageProvider'
import { useLanguage } from '../i18n/useLanguage'
import type { SiteLanguage } from '../i18n/types'
import { translations } from '../i18n/translations'
import type { NewsView, ProjectView } from '../v2/content/model'
import type { MapProject } from './map/model'
import { copy, V3_BASE } from './content'
import { useHomepageContent } from './useHomepageContent'
import { useV3Scroll } from './useV3Scroll'
import CenteredNavigation from './CenteredNavigation'
import { CorporateFooter } from './CorporateFooter'
import { DetailDialog } from './HomeSections'
import { SaudiProjectMap } from './map/SaudiProjectMap'
import { V3Image } from './Image'
import { Arrow } from './icons'
import { OFFICIAL_LINKEDIN, upgradeCopy } from './upgradeContent'
import { governancePolicies } from './navigationReadiness'
import { v3Brand } from './branding'
import { companyProfile as profile, PROFILE_ASSETS, profileStatistics } from './profileContent'
import { NewsSection } from './LatestUpdates'
import './styles.css'
import './premium.css'
import './expansive.css'
import './completion.css'
import './visual.css'
import './signature.css'
import './map/world.css'
import './navigation-redesign.css'
import './consolidated-pages.css'

export type ConsolidatedPageId='company'|'what-we-do'|'approach'|'projects'|'news'|'governance'

function ConsolidatedPageView({page}:{page:ConsolidatedPageId}){
 const {language,direction}=useLanguage(),t=copy(language),u=upgradeCopy(language),dictionary=translations[language]
 const location=useLocation()
 const {content}=useHomepageContent(language),data=content.data
 const root=useRef<HTMLDivElement>(null),detailReturn=useRef<HTMLElement|null>(null)
 const [article,setArticle]=useState<NewsView>()
 const [projectSearch,setProjectSearch]=useState('')
 const category=new URLSearchParams(location.search).get('category')
 const requestedCategory=category==='residential'||category==='commercial'?category:'all'
 const [categorySelection,setCategorySelection]=useState({search:location.search,value:requestedCategory})
 const projectCategory=categorySelection.search===location.search?categorySelection.value:requestedCategory
 const setProjectCategory=(value:string)=>setCategorySelection({search:location.search,value})
 const brand=v3Brand(language)
 const local=(path:string)=>{const url=new URL(path,window.location.origin);url.searchParams.set('lang',language);return url.pathname+url.search+url.hash}
 useV3Scroll(root)
 useEffect(()=>{
  const previous={lang:document.documentElement.lang,dir:document.documentElement.dir,title:document.title}
  document.documentElement.lang=language;document.documentElement.dir=direction
  const titles:Record<ConsolidatedPageId,string>={company:language==='en'?'About Us':'من نحن','what-we-do':language==='en'?'What We Do':'ماذا نقدم',approach:language==='en'?'Our Approach':'نهجنا',projects:t.projects,news:data.news.length?t.news:language==='ar'?'من مشاريعنا':'Project Highlights',governance:u.governance}
  document.title=titles[page]+' | '+brand.label
  return()=>{document.documentElement.lang=previous.lang;document.documentElement.dir=previous.dir;document.title=previous.title}
 },[language,direction,page,brand.label,t.projects,t.news,u.governance,data.news.length])
 const services=data.services
 const projectCards=data.projects
 const filteredProjectCards=projectCards.filter(project=>{
  const matchesCategory=projectCategory==='all'||project.category===projectCategory
  const query=projectSearch.trim().toLocaleLowerCase(language)
  const matchesSearch=!query||[project.name,project.location,project.summary,project.slug,project.category].some(value=>value?.toLocaleLowerCase(language).includes(query))
  return matchesCategory&&matchesSearch
 })
 const titles:Record<ConsolidatedPageId,string>={company:language==='ar'?'من نحن':'About Us','what-we-do':u.whatWeDo,approach:u.ourApproach,projects:t.projects,news:data.news.length?t.news:language==='ar'?'من مشاريعنا':'Project Highlights',governance:u.governance}
 const intros:Record<ConsolidatedPageId,string>={company:profile.about.summary[language],'what-we-do':profile.servicesIntro[language],approach:profile.policies[0].summary[language],projects:t.projectDescription,news:data.news.length?t.menuNews:(language==='ar'?'اكتشف مجموعة من مشاريعنا السكنية والتجارية.':'Explore a selection of our residential and commercial projects.'),governance:u.governanceIntro}
 const heroImages:Record<ConsolidatedPageId,string>=Object.fromEntries(['company','what-we-do','approach','projects','news','governance'].map(id=>[id,PROFILE_ASSETS+'projects/malfa-al-asala-riyadh.webp'])) as Record<ConsolidatedPageId,string>
 const textSection=(id:string,title:string,lead:string,body:string[],image:string,links?:{label:string;to:string}[])=><section className="v3-consolidated-section" id={id} key={id}><div className="v3-consolidated-section-copy"><p className="v3-eyebrow">FBS CONTRACTING</p><h2>{title}</h2><p className="v3-consolidated-lead">{lead}</p>{body.filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}{links?.length&&<nav className="v3-consolidated-inline-links" aria-label={title}>{links.map(link=><Link key={link.to} to={local(link.to)}>{link.label}<Arrow/></Link>)}</nav>}</div><div className="v3-consolidated-section-visual"><V3Image src={image} alt={title}/><span className="v3-visual-label">{language==='ar'?'تصور معماري':'Architectural visualization'}</span></div></section>
 const anchors=page==='company'?[
  {label:language==='en'?'About FBS':'عن FBS',to:'#about'},
  {label:language==='en'?'Achievements':'إنجازاتنا',to:'#achievements'},
  {label:language==='en'?'Leadership':'القيادة',to:'#leadership-messages'},
  {label:language==='ar'?'الرؤية والرسالة':'Vision & Mission',to:'#vision-mission'},
  {label:language==='en'?'Our Values':'قيمنا',to:'#values'},
  {label:t.visionLink,to:'#saudi-vision'},
  {label:u.governance,to:V3_BASE+'/governance'},
 ]:page==='what-we-do'?[{label:u.services,to:'#services'},{label:u.capabilities,to:'#capabilities'}]:page==='approach'?[{label:u.howWeDeliver,to:'#delivery'},{label:u.continuity,to:'#continuity'},{label:t.nav.sustainability,to:'#sustainability'},{label:t.nav.training,to:contractingPath('training')}]:page==='projects'?[{label:language==='en'?'Project directory':'دليل المشاريع',to:'#directory'},{label:mapCopyTitle(language),to:'#project-map'}]:page==='news'?[{label:language==='en'?'Latest updates':'آخر المستجدات',to:'#latest'},{label:u.follow,to:OFFICIAL_LINKEDIN}]:[{label:language==='en'?'Governance overview':'نظرة عامة على الحوكمة',to:'#governance-overview'},{label:language==='en'?'Policy topics':'موضوعات السياسات',to:'#policy-topics'}]
 return <div className="fbs-v3 v3-consolidated" dir={direction} lang={language} ref={root} id="v3-top" data-consolidated-page={page}>
  <a className="v3-skip" href="#v3-main">{t.skip}</a><CenteredNavigation t={t} data={data} onNews={item=>{detailReturn.current=root.current?.querySelector<HTMLElement>('[data-v3-group=news]')??null;setArticle(item)}}/>
  <div data-v3-page><main className="v3-consolidated-main" id="v3-main">
   {page==='company'?<header className="v3-company-hero"><div><p className="v3-eyebrow">FBS CONTRACTING</p><h1>{titles.company}</h1><p>{profile.brand.heading[language]}</p></div><nav aria-label={language==='ar'?'في هذه الصفحة':'On this page'}>{anchors.map(anchor=>anchor.to.startsWith('#')?<a key={anchor.to} href={anchor.to}>{anchor.label}</a>:<Link key={anchor.to} to={local(anchor.to)}>{anchor.label}</Link>)}</nav></header>:<header className="v3-consolidated-hero"><div className="v3-consolidated-hero-copy"><p className="v3-eyebrow">{dictionary.home.hero.eyebrow}</p><h1>{titles[page]}</h1><p>{intros[page]}</p><nav aria-label={t.navigation}>{anchors.map(anchor=>anchor.to.startsWith('http')?<a key={anchor.to} href={anchor.to} target="_blank" rel="noopener noreferrer">{anchor.label}<Arrow/></a>:anchor.to.startsWith('#')?<a key={anchor.to} href={anchor.to}>{anchor.label}<Arrow/></a>:<Link key={anchor.to} to={local(anchor.to)}>{anchor.label}<Arrow/></Link>)}</nav></div><div className="v3-consolidated-hero-visual"><V3Image src={heroImages[page]} alt="" eager/><span className="v3-visual-label">{language==='ar'?'تصور معماري':'Architectural visualization'}</span></div><span className="v3-consolidated-index">FBS / 0{['company','what-we-do','approach','projects','news','governance'].indexOf(page)+1}</span></header>}
   {page==='company'&&<>
    {textSection('about',profile.about.title[language],profile.about.summary[language],profile.about.paragraphs.map(text=>text[language]),PROFILE_ASSETS+'projects/malfa-al-asala-riyadh.webp')}
    <section className="v3-consolidated-block v3-company-achievements" id="achievements"><span id="presence" aria-hidden="true"/><div className="v3-consolidated-heading"><h2>{language==='ar'?'إنجازاتنا':'Achievements'}</h2><p>{profile.regions.map(city=>city[language]).join(' · ')}</p></div><dl className="v3-profile-figures">{profileStatistics(language).map(stat=><div key={stat.id}><dt>{stat.label}</dt><dd>{new Intl.NumberFormat(language).format(stat.value)}+</dd></div>)}</dl></section>
    <section className="v3-consolidated-block" id="leadership-messages"><div className="v3-consolidated-heading"><h2>{language==='ar'?'رسائل القيادة':'Leadership messages'}</h2></div><div className="v3-consolidated-leadership">{profile.messages.map(message=><article className="v3-leadership-message" id={message.id+'-message'} key={message.id}><V3Image src={PROFILE_ASSETS+message.image} alt={message.name[language]}/><div><p className="v3-eyebrow">{message.role[language]}</p><h3>{message.name[language]}</h3><p>{message.summary[language]}</p></div></article>)}</div></section>
    <section className="v3-consolidated-block" id="leadership"><div className="v3-consolidated-heading"><h2>{language==='ar'?'الإدارة التنفيذية':'Executive management'}</h2></div><div className="v3-team-grid">{profile.executives.map(person=><article className="v3-team-card" key={person.id}><img src={PROFILE_ASSETS+person.image} alt={person.name[language]} loading="lazy"/><div><h3>{person.name[language]}</h3><p>{person.role[language]}</p></div></article>)}</div></section>
    <section className="v3-consolidated-block" id="why-fbs"><div className="v3-consolidated-heading"><h2>{t.nav.whyFbsContracting}</h2></div><div className="v3-profile-text-grid">{profile.differentiators.map(item=><article key={item.id}><h3>{item.title[language]}</h3><p>{item.summary[language]}</p></article>)}</div></section>
    <section className="v3-consolidated-block v3-company-vision" id="vision-mission"><div className="v3-company-statements"><article><span className="v3-eyebrow">01</span><h2>{language==='ar'?'رؤيتنا':'Our vision'}</h2><p>{profile.vision.summary[language]}</p></article><article><span className="v3-eyebrow">02</span><h2>{language==='ar'?'رسالتنا':'Our mission'}</h2><p>{profile.mission.summary[language]}</p></article></div><div className="v3-company-objectives"><h3>{language==='ar'?'أهدافنا':'Our objectives'}</h3><ol>{profile.objectives.map(point=><li key={point.en}>{point[language]}</li>)}</ol></div></section>
    <section className="v3-consolidated-block" id="values"><div className="v3-consolidated-heading"><h2>{language==='ar'?'قيمنا الأساسية':'Our core values'}</h2></div><div className="v3-profile-values">{profile.values.map((value,index)=><article key={value.en}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h3>{value[language]}</h3></article>)}</div></section>
    <section className="v3-consolidated-block" id="saudi-vision"><div className="v3-consolidated-heading"><h2>{profile.vision2030.title[language]}</h2><p>{profile.vision2030.summary[language]}</p></div><ul className="v3-profile-points">{profile.vision2030.points.map(point=><li key={point.en}>{point[language]}</li>)}</ul></section>

    <section className="v3-consolidated-block" id="certificates"><div className="v3-consolidated-heading"><h2>{language==='ar'?'نسخ الشهادات':'Certificate copies'}</h2><p>{language==='ar'?'للاستفسار عن الشهادات وتفاصيلها الحالية، يرجى التواصل مع فريقنا.':'For enquiries about certificates and their current details, please contact our team.'}</p></div><div className="v3-profile-certificates">{profile.certificates.map(item=><a href={PROFILE_ASSETS+item.image} key={item.title} target="_blank" rel="noopener noreferrer"><img src={PROFILE_ASSETS+item.image} alt={item.title} loading="lazy"/><span>{item.title}</span></a>)}</div></section>
    <section className="v3-consolidated-block" id="partners"><div className="v3-consolidated-heading"><h2>{language==='ar'?'شركاؤنا الاستراتيجيون':'Strategic partners'}</h2></div><ul className="v3-profile-partners">{profile.partners.map(partner=><li key={partner.en}>{partner[language]}</li>)}</ul><h3 className="v3-profile-clients-title">{language==='ar'?'عملاؤنا':'Our clients'}</h3><ul className="v3-profile-partners">{profile.clients.map(client=><li key={client}>{client}</li>)}</ul></section>
   </>}
   {page==='what-we-do'&&<>
    <section className="v3-consolidated-block" id="services"><div className="v3-consolidated-heading"><h2>{u.services}</h2><p>{profile.servicesIntro[language]}</p></div><div className="v3-profile-text-grid">{services.map((service,index)=><article key={service.id}><span className="v3-eyebrow">0{index+1}</span><h3>{service.title}</h3><p>{service.summary}</p></article>)}</div></section>
    <section className="v3-consolidated-block" id="capabilities"><div className="v3-consolidated-heading"><h2>{language==='ar'?'قطاعاتنا':'Our sectors'}</h2><p>{language==='ar'?'نقدم خدماتنا في مجموعة متنوعة من قطاعات البناء.':'We provide construction services across a range of sectors.'}</p></div><div className="v3-profile-sector-grid">{profile.sectors.map(sector=><article key={sector.id}><V3Image src={PROFILE_ASSETS+sector.image} alt={sector.title[language]}/><div><h3>{sector.title[language]}</h3><small>{language==='ar'?'صورة توضيحية للقطاع':'Illustrative sector image'}</small></div></article>)}</div></section>
   </>}
   {page==='approach'&&<>
    <section className="v3-consolidated-block" id="delivery"><div className="v3-consolidated-heading"><h2>{u.howWeDeliver}</h2><p>{profile.servicesIntro[language]}</p></div><Link className="v3-link" to={local(V3_BASE+'/what-we-do#services')}>{u.services}<Arrow/></Link></section>
    <div className="v3-profile-policy-grid">{profile.policies.map(policy=><section className="v3-consolidated-block" id={policy.id} key={policy.id}><div className="v3-consolidated-heading"><h2>{policy.title[language]}</h2><p>{policy.summary[language]}</p></div><ul className="v3-profile-points">{policy.points.map(point=><li key={point.en}>{point[language]}</li>)}</ul>{policy.id==='continuity'&&<div aria-hidden="true">{['risk-assessment-management','business-impact-analysis','plan-development','recovery-restoration','leadership-accountability'].map(id=><span id={id} key={id}/>)}</div>}</section>)}</div>
    <section className="v3-consolidated-block" id="social-responsibility"><div className="v3-consolidated-heading"><h2>{t.sustainabilityContent.items.social.title}</h2><p>{profile.vision2030.points[1][language]}</p></div><Link className="v3-link" to={local(contractingPath('training'))}>{t.nav.training}<Arrow/></Link></section>
   </>}
   {page==='projects'&&<>
    <section className="v3-consolidated-block" id="directory"><div className="v3-consolidated-heading"><p className="v3-eyebrow">{t.featured}</p><h2>{t.featuredTitle}</h2><p>{t.projectDescription}</p></div><div className="v3-project-filters" role="group" aria-label={language==='en'?'Filter projects':'تصفية المشاريع'}><label className="v3-project-search"><span>{language==='en'?'Search projects':'ابحث في المشاريع'}</span><input type="search" value={projectSearch} onChange={event=>setProjectSearch(event.target.value)} placeholder={language==='en'?'Name, city or details':'الاسم أو المدينة أو التفاصيل'} /></label><div className="v3-project-filter-buttons">{(['all','residential','commercial'] as const).map(filter=><button type="button" key={filter} aria-pressed={projectCategory===filter} onClick={()=>setProjectCategory(filter)}>{filter==='all'?(language==='en'?'All projects':'كل المشاريع'):filter==='residential'?t.nav.residential:t.nav.commercial}</button>)}</div></div><div className="v3-project-directory">{filteredProjectCards.length?filteredProjectCards.map(project=><ProjectDirectoryCard key={project.id} project={project} language={language}/>):<p className="v3-project-no-results" role="status">{language==='en'?'No projects match this search.':'لا توجد مشاريع تطابق هذا البحث.'}</p>}</div></section>
    <section className="v3-consolidated-block v3-project-categories" aria-label={t.projects}><div className="v3-consolidated-heading"><p className="v3-eyebrow">{t.nav.ourProjects}</p><h2>{dictionary.home.projectCategories.titleLine1} {dictionary.home.projectCategories.titleLine2}</h2><p>{dictionary.home.projectCategories.description}</p></div><div className="v3-project-category-links"><article id="residential"><h3>{dictionary.home.projectCategories.residential.title}</h3><p>{dictionary.home.projectCategories.residential.description}</p><Link to={local(V3_BASE+'/projects?category=residential#directory')}>{u.viewCategory}<Arrow/></Link></article><article id="commercial"><h3>{dictionary.home.projectCategories.commercial.title}</h3><p>{dictionary.home.projectCategories.commercial.description}</p><Link to={local(V3_BASE+'/projects?category=commercial#directory')}>{u.viewCategory}<Arrow/></Link></article></div></section>
    <div id="project-map" className="v3-consolidated-map"><SaudiProjectMap language={language} projects={data.projects} preview={data.projects.some(project=>!project.published)}/></div>
   </>}
   {page==='news'&&<div id="latest"><NewsSection t={t} data={data} onOpen={item=>{detailReturn.current=document.activeElement as HTMLElement;setArticle(item)}}/></div>}
   {page==='governance'&&<>
    <section className="v3-consolidated-block" id="governance-overview"><span id="governance-framework" aria-hidden="true"/><div className="v3-consolidated-heading"><p className="v3-eyebrow">{u.governance}</p><h2>{language==='en'?'A clear guide to governance topics':'دليل واضح لموضوعات الحوكمة'}</h2><p>{u.governanceOverview}</p></div></section>
    <section className="v3-consolidated-block" id="policy-topics"><span id="data-protection-officer" aria-hidden="true"/><span id="whistleblowing-policy" aria-hidden="true"/><div className="v3-consolidated-heading"><p className="v3-eyebrow">FBS CONTRACTING</p><h2>{language==='en'?'Governance topics':'موضوعات الحوكمة'}</h2></div><div className="v3-governance-topic-grid">{governancePolicies.map(policy=>({id:policy.slug,title:policy[language],summary:policy.slug==='code-of-ethics'?(language==='ar'?'النزاهة والكفاءة المهنية والتعاون من القيم التي توجه عملنا وعلاقاتنا مع العملاء.':'Integrity, professionalism and collaboration guide our work and relationships with clients.'):policy.slug==='privacy-policy'?(language==='ar'?'للاستفسارات المتعلقة بالخصوصية والتعامل مع بياناتك عند التواصل معنا، يرجى استخدام قنوات التواصل الرسمية.':'For questions about privacy and the handling of your enquiry data, please use our official contact channels.'):(language==='ar'?'للاستفسارات والطلبات المتعلقة بحماية بياناتك الشخصية، تواصل مع فريق FBS للمقاولات.':'Contact the FBS Contracting team with questions or requests relating to the protection of your personal data.')})).map(topic=><article id={topic.id} key={topic.id}><span className="v3-governance-topic-mark" aria-hidden="true">↗</span><h3>{topic.title}</h3><p>{topic.summary}</p><Link className="v3-link" to={local(contractingPath('contact'))}>{t.contactLink}<Arrow/></Link></article>)}</div></section>
   </>}
  </main><CorporateFooter t={t} data={data}/></div>
  {article&&<DetailDialog t={t} title={article.title} onClose={()=>{setArticle(undefined);const target=detailReturn.current;detailReturn.current=null;if(target)requestAnimationFrame(()=>target.focus({preventScroll:true}))}}>{article.image&&<div className="v3-consolidated-article-image"><V3Image media={article.image} alt={article.title} eager/></div>}<p className="v3-lead">{article.excerpt}</p><div className="v3-article-body">{article.body.split(/\n\s*\n/).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>{'linkedinUrl' in article&&article.linkedinUrl&&<a className="v3-link" href={article.linkedinUrl} target="_blank" rel="noopener noreferrer">{t.originalPost}<Arrow/></a>}</DetailDialog>}
 </div>
}

function ProjectDirectoryCard({project,language}:{project:ProjectView;language:SiteLanguage}){
 const t=copy(language),u=upgradeCopy(language)
 const category=project.category==='residential'?(language==='en'?'Residential':'سكني'):project.category==='commercial'?(language==='en'?'Commercial':'تجاري'):t.projects
 return <Link className="v3-project-directory-card" to={V3_BASE+'/projects/'+encodeURIComponent(project.slug)+'?lang='+language}>{project.image?<V3Image media={project.image} alt={project.image.alt||project.name} eager/>:<div className="v3-project-no-image" aria-label={language==='en'?'Project image unavailable':'صورة المشروع غير متاحة'}><span aria-hidden="true">FBS</span><small>{language==='en'?'FBS Contracting':'FBS للمقاولات'}</small></div>}<div><p className="v3-eyebrow">{category} · {project.location||t.projects}{project.period?` · ${project.period.startYear}–${project.period.endYear}`:''}</p><h3>{project.name}</h3>{(project as MapProject).mediaKind==='render'&&<small className="v3-project-media-kind">{language==='ar'?'تصور معماري':'Architectural visualization'}</small>}{project.summary&&<p>{project.units?new Intl.NumberFormat(language).format(project.units.count)+' '+(project.units.type==='villas'?(language==='ar'?'فيلا':'villas'):(language==='ar'?'شقة':'apartments')):project.summary.split(' · ')[0]}</p>}<span className="v3-link">{u.viewCategory}<Arrow/></span></div></Link>
}
function mapCopyTitle(language:SiteLanguage){return language==='en'?'Saudi Arabia project map':'خريطة المشاريع في السعودية'}
export default function V3ConsolidatedPage({page}:{page:ConsolidatedPageId}){const [initial]=useState<SiteLanguage>(()=>new URLSearchParams(window.location.search).get('lang')==='ar'?'ar':'en');return <LanguageProvider initialLanguage={initial}><ConsolidatedPageView page={page}/></LanguageProvider>}
