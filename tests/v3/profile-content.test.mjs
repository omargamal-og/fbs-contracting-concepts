import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { emptyHomepage } from '../../src/contracting/site/v2/content/model.ts'
import { applyProfileContent, companyProfile } from '../../src/contracting/site/v3/profileContent.ts'
import { profileProjects, profileProjectFacts, profileProjectMeta } from '../../src/contracting/site/v3/profileProjects.ts'
import { homepageUpdates } from '../../src/contracting/site/v3/updatesModel.ts'

test('disputed company area and project period are withheld in both languages', () => {
 for (const language of ['ar','en']) {
  const data=applyProfileContent(emptyHomepage(language),language),projects=profileProjects(language)
  assert.equal(data.statistics.length,3)
  assert.ok(data.statistics.every(stat=>!stat.id.includes('area')))
  assert.equal(projects.find(project=>project.slug==='malfa-al-mokaymen-madinah').period,null)
  assert.equal(profileProjectFacts('malfa-jeddah-jeddah',language).length,2)
  assert.equal(data.contact.email,'info.cont@fbs.com.sa')
  assert.equal(data.contact.phone,'920024010')
 }
})
test('profile records are unique, source-referenced, city-only and never assigned delivery status from dates', () => {
 const projects=profileProjects('en')
 assert.equal(projects.length,35)
 assert.equal(new Set(projects.map(project=>project.slug)).size,35)
 assert.ok(projects.every(project=>project.coordinates===null&&project.deliveryStatus==='unspecified'))
 assert.ok(projects.every(project=>project.profileSource.pages.length>0))
 assert.ok(projects.every(project=>!project.summary.startsWith('Profile p.')))
 for (const project of projects.filter(project=>project.image)) assert.ok(existsSync('public'+project.image.developmentUrl))
 assert.equal(profileProjectMeta('king-abdullah-road-starbucks-riyadh').imageSource.en,39)
 assert.equal(profileProjectMeta('king-abdullah-road-starbucks-riyadh').imageSource.ar,38)
 assert.equal(companyProfile.executives.length,6)
 assert.equal(companyProfile.sectors.find(sector=>sector.id==='entertainment').title.en,'Entertainment')
})
test('the updates model falls back to real project links and prefers actual news without inventing dates', () => {
 const data=applyProfileContent(emptyHomepage('en'),'en');data.projects=profileProjects('en')
 const highlights=homepageUpdates(data)
 assert.equal(highlights.length,8)
 assert.ok(highlights.every(card=>card.kind==='project'&&card.to.includes('/projects/')))
 assert.ok(highlights.every(card=>data.projects.some(project=>card.to.includes(project.slug))))
 const fixture={id:'test-record',slug:'test-record',title:'Test record',excerpt:'Test excerpt',body:'Test body',date:null,linkedinUrl:null}
 data.news=[fixture]
 const news=homepageUpdates(data)
 assert.equal(news.length,1)
 assert.equal(news[0].kind,'news')
 assert.equal(news[0].news,fixture)
 assert.equal(news[0].news.date,null)
 assert.ok(news[0].to.endsWith('#story-test-record'))
})
