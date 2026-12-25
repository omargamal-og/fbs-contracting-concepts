import type { HomepageView, MediaRef, NewsView } from '../v2/content/model'
import { V3_BASE } from './content'
import { featuredProfileProjectSlugs } from './profileProjects'
import { projectDetailPath } from './projectNavigation'
import type { MapProject } from './map/model'

export type UpdateCard={id:string;kind:'news'|'project';title:string;category:string;excerpt:string;to:string;image?:MediaRef;news?:NewsView;visualization?:boolean}
export function homepageUpdates(data:HomepageView):UpdateCard[]{
 const ar=data.language==='ar'
 if(data.news.length)return data.news.map(item=>({id:item.id,kind:'news',title:item.title,category:ar?'أخبار الشركة':'Company news',excerpt:item.excerpt,to:V3_BASE+'/news?lang='+data.language+'#story-'+item.id,image:item.image,news:item}))
 return data.projects.filter(project=>featuredProfileProjectSlugs.includes(project.slug)&&project.image).map(project=>({
  id:project.id,kind:'project',title:project.name,category:project.category==='residential'?(ar?'مشروع سكني':'Residential project'):(ar?'مشروع تجاري':'Commercial project'),
  excerpt:[project.location,project.units?new Intl.NumberFormat(data.language).format(project.units.count)+' '+(project.units.type==='villas'?(ar?'فيلا':'villas'):(ar?'شقة':'apartments')):null].filter(Boolean).join(' · '),
  to:projectDetailPath(project.slug,data.language),image:project.image,visualization:(project as MapProject).mediaKind==='render',
 }))
}
