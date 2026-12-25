import { useCallback, useEffect, useState } from 'react'
import { getPublicHomepage } from '../content/publicContent'
import { adaptPublishedHomepage } from '../v2/content/loadHomepage'
import { emptyHomepage, type HomepageView } from '../v2/content/model'
import type { SiteLanguage } from '../i18n/types'
import { profileProjects } from './profileProjects'
import { applyProfileContent } from './profileContent'
import type { MapProject } from './map/model'

export type V3HomepageView = HomepageView
export type V3Content = {data:V3HomepageView;status:'loading'|'ready'|'unavailable'|'error'}
function localProfile(language:SiteLanguage,status:V3Content['status']):V3Content {
 const data=applyProfileContent(emptyHomepage(language),language)
 data.projects=profileProjects(language)
 return {data,status}
}
export function useHomepageContent(language:SiteLanguage){
 const [revision,setRevision]=useState(0),[loaded,setLoaded]=useState<{key:string;value:V3Content}>()
 const key=language+':'+revision
 useEffect(()=>{
  const controller=new AbortController()
  const deadline=window.setTimeout(()=>{controller.abort();setLoaded({key,value:localProfile(language,'error')})},8000)
  async function load():Promise<V3Content>{
   const result=await getPublicHomepage({language,signal:controller.signal})
   if(result.status!=='ready')return localProfile(language,result.status==='error'?'error':'unavailable')
   const data=applyProfileContent(await adaptPublishedHomepage(result.data,language,controller.signal),language)
   const bySlug=new Map<string,MapProject>()
   for(const profile of profileProjects(language))bySlug.set(profile.slug,profile)
   for(const project of data.projects){
    const profile=bySlug.get(project.slug)
    const cityKey=result.data.projects.find(row=>row.item.id===project.id)?.details.city_key??null
    // Match by stable slug. CMS publication/media/status stay intact; local evidence is not approval.
    // City-only profile evidence is never promoted to a precise project coordinate.
    bySlug.set(project.slug,{...profile,...project,cityKey:profile?.cityKey||cityKey,
     image:project.image||profile?.image,summary:project.summary||profile?.summary||null,
     period:profile?profile.period:project.period,units:project.units||profile?.units||null,
     profileSource:profile?.profileSource,mediaKind:project.image?undefined:profile?.mediaKind})
   }
   data.projects=[...bySlug.values()]
   data.news.sort((a,b)=>(Date.parse(b.date??'')||0)-(Date.parse(a.date??'')||0))
   return {data,status:'ready'}
  }
  void load().then(value=>{if(!controller.signal.aborted)setLoaded({key,value})}).catch(()=>{if(!controller.signal.aborted)setLoaded({key,value:localProfile(language,'error')})}).finally(()=>window.clearTimeout(deadline))
  return()=>{controller.abort();window.clearTimeout(deadline)}
 },[language,key])
 return {content:loaded?.key===key?loaded.value:localProfile(language,'loading'),retry:useCallback(()=>setRevision(value=>value+1),[])}
}
