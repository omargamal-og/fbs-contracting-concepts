import type { SiteLanguage } from '../../i18n/types'

export const regions = [
 {id:'riyadh',name:{en:'Riyadh Province',ar:'منطقة الرياض'}},
 {id:'makkah',name:{en:'Makkah Province',ar:'منطقة مكة المكرمة'}},
 {id:'madinah',name:{en:'Madinah Province',ar:'منطقة المدينة المنورة'}},
 {id:'tabuk',name:{en:'Tabuk Province',ar:'منطقة تبوك'}},
]
const cityRegions:Record<string,string>={riyadh:'riyadh',jeddah:'makkah',taif:'makkah',madinah:'madinah',tabuk:'tabuk'}
export const regionForCity = (city: string | null | undefined) => city?cityRegions[city]:undefined

// Public Esri World Imagery service; production can configure its licensed provider.
// Tile errors fall back to OpenStreetMap, then an interactive Natural Earth outline.
const configured = import.meta.env.VITE_CONTRACTING_SATELLITE_URL as string | undefined
const url = configured === undefined ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' : configured
export const satelliteProvider = {
 url: /^https:\/\//.test(url) && ['{z}','{x}','{y}'].every(part=>url.includes(part)) ? url : null,
 attribution: configured ? String(import.meta.env.VITE_CONTRACTING_SATELLITE_ATTRIBUTION || 'Configured imagery provider') : 'Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community',
}
export function mapText(language:SiteLanguage){return language==='ar'?{
 title:'اكتشف مواقع مشاريعنا',regions:'تصفية المشاريع حسب المنطقة',mapLabel:'خريطة مجموعات المشاريع على مستوى المدينة',
 cityGroup:'مجموعة على مستوى المدينة',projects:'مشروعًا',projectInformation:'معلومات المشروع',explore:'استكشف مشاريعنا',
 cityNote:'تمثل العلامات مجموعات على مستوى المدينة، وليست مواقع قطع الأراضي. جميع المشاريع متاحة في القائمة.',
 projectList:'قائمة المشاريع',inView:'مشروعًا في العرض الحالي',details:'استعراض المشروع',empty:'لا توجد مشاريع في هذه المنطقة.',
 reset:'إعادة ضبط الخريطة',zoomIn:'تكبير',zoomOut:'تصغير',loading:'جارٍ تحميل الخريطة…',
 listFallback:'الخريطة غير متاحة. يمكنك تصفح جميع المشاريع من القائمة.',streetFallback:'صور الأقمار الصناعية غير متاحة؛ تُعرض خريطة الشوارع.',
 outlineFallback:'خلفية الخريطة غير متاحة؛ تبقى مجموعات المدن والقائمة تفاعلية.',visualization:'تصور معماري',
 }:{
 title:'Explore our project locations',regions:'Filter projects by region',mapLabel:'City-level project groups map',
 cityGroup:'City-level group',projects:'projects',projectInformation:'Project information',explore:'Explore our projects',
 cityNote:'Markers group projects at city level; they are not site or plot locations. Every project is available in the list.',
 projectList:'Project list',inView:'projects in this view',details:'Project details',empty:'No projects in this region.',
 reset:'Reset map',zoomIn:'Zoom in',zoomOut:'Zoom out',loading:'Loading map…',
 listFallback:'Map unavailable. Browse every project using the list.',streetFallback:'Satellite imagery is unavailable; showing a street map.',
 outlineFallback:'Map tiles are unavailable; city groups and the project list remain interactive.',visualization:'Architectural visualization',
 }}
