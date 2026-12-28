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

// Check the model contract used by the material and PPF passes before publishing.
const binary=readFileSync('dist/auto.glb')
assert.equal(binary.toString('ascii',0,4),'glTF')
assert.equal(binary.readUInt32LE(8),binary.length)
const gltf=JSON.parse(binary.toString('utf8',20,20+binary.readUInt32LE(12)))
assert.match(gltf.asset.extras.title,/BMW M4/)
assert(gltf.extensionsRequired.includes('EXT_meshopt_compression'))
const surfaces=new Set()
let triangles=0
for(const mesh of gltf.meshes)for(const primitive of mesh.primitives){
 surfaces.add(gltf.materials[primitive.material].name)
 triangles+=gltf.accessors[primitive.indices].count/3
}
for(const name of ['Hood','Mesheszx1Mtl','Mesheslivery1Mtl','Meshesbody151Mtl','Mesheswindows1Mtl','Meshesm8rim1Mtl','Meshesm8rim0011Mtl']){
 assert(surfaces.has(name),'Missing M4 surface '+name)
}
assert(triangles<=150000 && binary.length<=2000000)
console.log('M4:',triangles,'triangles,',binary.length,'bytes')
