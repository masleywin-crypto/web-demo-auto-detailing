import {readdirSync,readFileSync,existsSync,statSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {plans,cost,classes,services} from './data.js'
const pages=readdirSync('dist').filter(f=>f.endsWith('.html'))
assert.equal(services.length,8)
assert.equal(pages.length,42)
assert.equal(new Set(plans.map(p=>p.id)).size,35)
let links=0
for(const page of pages){
 const html=readFileSync('dist/'+page,'utf8')
 assert.equal(html.match(/<h1>/g)?.length,1,page)
 for(const [,href] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 if(href.startsWith('https://'))continue
 const [file,anchor]=href.split('#')
 const target='dist/'+(file.split('?')[0]||page)
 assert(existsSync(target),page+' → '+target)
 if(anchor)assert(readFileSync(target,'utf8').includes('id="'+anchor+'"'),href)
 links++
 }
}
for(const p of plans){
 assert(pages.includes(p.id+'.html'))
 classes.forEach((_,i)=>assert.equal(cost(p,i),Math.round(p.price*(10+i)/10)*1000))
}
assert(statSync('dist/auto.glb').size<3000000)
assert(statSync('dist/poster.webp').size<300000)
console.log('Verified',pages.length,'pages,',links,'local references, 140 prices and asset budgets')
