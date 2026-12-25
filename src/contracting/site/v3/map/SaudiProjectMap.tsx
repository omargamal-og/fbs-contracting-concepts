import { useEffect, useMemo, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import { Link } from 'react-router-dom'
import type { SiteLanguage } from '../../i18n/types'
import { useReducedMotion } from '../../v2/motion/useReducedMotion'
import { V3Image } from '../Image'
import { Arrow } from '../icons'
import { cities, type MapProject } from './model'
import boundary from '../geography/saudi-boundary.json'
import { projectDetailPath } from '../projectNavigation'
import { mapText, regions, regionForCity, satelliteProvider } from './satelliteContent'
import 'leaflet/dist/leaflet.css'

export function SaudiProjectMap({language,projects}:{language:SiteLanguage;projects:MapProject[];preview?:boolean}){
 const t=mapText(language),reduced=useReducedMotion(),section=useRef<HTMLElement>(null),host=useRef<HTMLDivElement>(null)
 const map=useRef<Leaflet.Map|null>(null),library=useRef<typeof Leaflet|null>(null)
 const [near,setNear]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const [region,setRegion]=useState('all'),[selected,setSelected]=useState(''),[reset,setReset]=useState(0)
 const [mode,setMode]=useState<'satellite'|'street'|'outline'>(satelliteProvider.url?'satellite':'street')
 const filtered=useMemo(()=>projects.filter(project=>region==='all'||regionForCity(project.cityKey)===region),[projects,region])
 const active=filtered.find(project=>project.slug===selected)||filtered[0]
 const groups=useMemo(()=>cities.flatMap(city=>{
  const entries=filtered.filter(project=>project.cityKey===city.id)
  return entries.length?[{...city,entries}]:[]
 }),[filtered])
 const groupKey=groups.map(group=>group.id).join(',')
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setNear(true);observer.disconnect()}},{rootMargin:'250px'})
  if(section.current)observer.observe(section.current)
  return()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(!near||!host.current)return
  let disposed=false,instance:Leaflet.Map|undefined,resize:ResizeObserver|undefined
  void import('leaflet').then(L=>{
   if(disposed||!host.current)return
   library.current=L
   instance=L.map(host.current,{center:[24.7,44],zoom:5,minZoom:4,maxZoom:17,scrollWheelZoom:false,zoomControl:false,
    zoomAnimation:!reduced,fadeAnimation:!reduced,markerZoomAnimation:!reduced,attributionControl:true})
   map.current=instance
   L.control.zoom({position:'topleft',zoomInTitle:t.zoomIn,zoomOutTitle:t.zoomOut}).addTo(instance)
   instance.attributionControl.setPrefix('<a href="https://leafletjs.com/" target="_blank" rel="noopener noreferrer">Leaflet</a>')
   resize=new ResizeObserver(()=>instance?.invalidateSize({pan:false}))
   resize.observe(host.current)
   setReady(true)
  }).catch(()=>{if(!disposed)setFailed(true)})
  return()=>{disposed=true;resize?.disconnect();instance?.remove();map.current=null;setReady(false)}
 },[near,reduced,t.zoomIn,t.zoomOut])
 useEffect(()=>{
  const instance=map.current,L=library.current
  if(!ready||!instance||!L)return
  if(mode==='outline'){
   const outline=L.geoJSON(boundary as GeoJSON.Feature,{style:{color:'#649ABD',weight:1.5,fillColor:'#DAE4EA',fillOpacity:.8}}).addTo(instance)
   instance.attributionControl.addAttribution('Natural Earth')
   return()=>{outline.remove();instance.attributionControl.removeAttribution('Natural Earth')}
  }
  const satellite=mode==='satellite'
  const layer=L.tileLayer(satellite?satelliteProvider.url!:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
   maxZoom:17,maxNativeZoom:17,attribution:satellite?satelliteProvider.attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
  })
  let errors=0
  layer.on('tileload',()=>{errors=0})
  layer.on('tileerror',()=>{if(++errors>=3)setMode(satellite?'street':'outline')})
  layer.addTo(instance)
  // Leaflet's remove event also detaches its map listeners; keep it until removal.
  return()=>{layer.remove();layer.off()}
 },[ready,mode])
 useEffect(()=>{
  const instance=map.current,L=library.current
  if(!ready||!instance||!L)return
  const layer=L.layerGroup().addTo(instance)
  for(const group of groups){
   const selectedCity=active?.cityKey===group.id
   const marker=L.marker([group.coordinates[1],group.coordinates[0]],{keyboard:true,
    title:group.name[language]+' — '+t.cityGroup,
    icon:L.divIcon({className:'v3-satellite-pin'+(selectedCity?' is-selected':''),iconSize:[36,46],iconAnchor:[18,44],
     html:'<svg width="36" height="46" viewBox="0 0 36 46" aria-hidden="true"><path d="M18 1C8.6 1 1 8.6 1 18c0 11 17 27 17 27s17-16 17-27C35 8.6 27.4 1 18 1Z" fill="currentColor" stroke="white" stroke-width="2"/><circle cx="18" cy="17" r="5" fill="white"/></svg>'})})
   marker.on('click',()=>{setSelected(current=>group.entries.some(project=>project.slug===current)?current:group.entries[0].slug)})
   marker.bindTooltip(group.name[language]+' · '+group.entries.length+' · '+t.cityGroup,{direction:'top',offset:[0,-40]})
   marker.addTo(layer)
   const element=marker.getElement()
   element?.setAttribute('role','button')
   element?.setAttribute('aria-label',group.name[language]+': '+group.entries.length+' '+t.projects+' — '+t.cityGroup)
   element?.setAttribute('aria-pressed',String(selectedCity))
   element?.addEventListener('keydown',event=>{if(event.key===' '){event.preventDefault();marker.fire('click')}})
  }
  return()=>{layer.remove()}
 },[groups,active?.cityKey,language,ready,t.cityGroup,t.projects])
 useEffect(()=>{
  const instance=map.current,L=library.current
  if(!ready||!instance||!L)return
  const points=groups.map(group=>L.latLng(group.coordinates[1],group.coordinates[0]))
  if(points.length)instance.fitBounds(L.latLngBounds(points),{padding:[48,48],maxZoom:points.length===1?10:7,animate:false})
  else instance.setView([24.7,44],5,{animate:false})
 },[groupKey,region,reset,ready,groups])
 function selectProject(slug:string){
  setSelected(slug)
  const city=cities.find(city=>city.id===filtered.find(project=>project.slug===slug)?.cityKey)
  if(city&&map.current)map.current.panTo([city.coordinates[1],city.coordinates[0]],{animate:!reduced,duration:.35})
 }
 return <section ref={section} className="v3-section v3-map-section v3-satellite-map" id="v3-map" aria-labelledby="v3-map-title">
  <div className="v3-satellite-shell">
   <div className="v3-satellite-heading"><h2 id="v3-map-title">{t.title}</h2><span aria-hidden="true"/></div>
   <nav className="v3-region-filters" aria-label={t.regions}>{[{id:'all',name:{ar:'جميع المناطق',en:'All regions'}},...regions].map(item=><button key={item.id} type="button" data-region={item.id} aria-pressed={region===item.id} onClick={()=>{setRegion(item.id);setSelected('')}}>{item.name[language]}</button>)}</nav>
   <div className="v3-satellite-frame">
    <div className="v3-satellite-stage">
     <div ref={host} className="v3-leaflet-map" role="region" aria-label={t.mapLabel} data-map-mode={failed?'list':mode} data-map-ready={ready}/>
     {(!ready||failed)&&<p className="v3-satellite-status" role="status">{failed?t.listFallback:t.loading}</p>}
     <button className="v3-map-reset" type="button" disabled={!ready} onClick={()=>setReset(value=>value+1)}>{t.reset}</button>
     {mode!=='satellite'&&ready&&<p className="v3-map-fallback-note" role="status">{mode==='street'?t.streetFallback:t.outlineFallback}</p>}
    </div>
    <aside className="v3-satellite-sidebar" aria-label={t.projectInformation}>
     <p className="v3-eyebrow">{t.explore}</p><p className="v3-map-location-note">{t.cityNote}</p>
     <label className="v3-map-project-picker">{t.projectList}<select value={active?.slug||''} onChange={event=>selectProject(event.target.value)} disabled={!filtered.length}>{!filtered.length&&<option value="">{t.empty}</option>}{filtered.map(project=><option value={project.slug} key={project.slug}>{project.name} · {project.location}</option>)}</select></label>
     <p className="v3-map-count"><strong>{new Intl.NumberFormat(language).format(filtered.length)}</strong> {t.inView}</p>
     {active?<article className="v3-map-selected-project" aria-live="polite" aria-atomic="true">
      {active.image&&<V3Image media={active.image} alt={active.image.alt||active.name}/>}
      <h3>{active.name}</h3><p>{active.location}</p>
      {active.mediaKind==='render'&&<small>{t.visualization}</small>}
      <Link className="v3-link" to={projectDetailPath(active.slug,language)}>{t.details}<Arrow/></Link>
     </article>:<p role="status">{t.empty}</p>}
    </aside>
   </div>
  </div>
 </section>
}
