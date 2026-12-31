import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {W,D,H,pieces,openings,items,free,lights} from './model.mjs'
const canvas=document.querySelector('canvas'),scene=new T.Scene(),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
const oak='#c59769',dark='#73503a',linen='#efe4d2',black='#302d28',white='#fcf8ef',sage='#909275',stone='#d4c4ae'
let seed=172
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function texture(color){
 let c=document.createElement('canvas');c.width=c.height=512
 let g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,512,512)
 let wood=color===oak||color===dark
 for(let i=0;i<(wood?4400:80000);i++){
 g.fillStyle=random()>.5?'#ffffff24':'#361c071a'
 g.fillRect(random()*512,random()*512,random()*2,wood?random()*200:2)
 }
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const woodFinish=c=>c===oak||c===dark?.62:.94;const mats=new Map()
function mat(c){
 if(typeof c!=='string')return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial([oak,dark,linen,sage,stone].includes(c)?{map:texture(c),roughness:woodFinish(c)}:{color:c}))
 return mats.get(c)
}
const glass=new T.MeshStandardMaterial({color:0xbadad8,transparent:true,opacity:.23,depthWrite:false})
const glow=new T.MeshBasicMaterial({color:0xfff0cc})
let root=scene
function mesh(geo,x,y,z,c){
 let m=new T.Mesh(geo,mat(c));root.add(m);m.position.set(x,y,z);m.castShadow=c!==glass&&c!==glow;m.receiveShadow=true;return m
}
function box(x,y,z,w,h,d,c,r=0){return mesh(r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),x,y,z,c)}
function cyl(x,y,z,r,h,c,b=r){return mesh(new T.CylinderGeometry(r,b,h,36),x,y,z,c)}
function ball(x,y,z,w,h,d,c){let m=mesh(new T.SphereGeometry(1,32,20),x,y,z,c);m.scale.set(w,h,d);return m}
function group(x=0,z=0){root=new T.Group();scene.add(root);root.position.set(x,0,z);return root}
const shell={},lintels=[],spots=[]
for(let p of pieces){
 root=shell[p.id]??=group()
 box(p.x+p.w/2,H/2,p.z+p.d/2,p.w,H,p.d,'#e1d8c8')
}
for(let {id,x,z,w,d,top,sill} of openings){
 root=shell[id]
 lintels.push(box(x+w/2,(H+top)/2,z+d/2,w,H-top,d,'#e1d8c8'))
 if(id==="bathS"){box(x-421,1045,z+d+24,840,2090,46,oak);box(x-72,1000,z+d+50,22,260,12,black);box(x,2155,z+d+28,1740,58,65,dark)};if(sill){
 box(x+w/2,sill/2,z+d/2,w,sill,d,'#e1d8c8')
 box(x+85,(sill+top)/2,z+d/2,10,top-sill,d,new T.MeshBasicMaterial({color:0xfff9ea}))
 for(let j of [25,d/2,d-25])box(x+50,(top+sill)/2,z+j,75,top-sill,45,white)
 for(let y of [sill,top])box(x+40,y,z+d/2,140,48,d,dark)
 for(let j=0;j<7;j++)cyl(6935,1330,225+j*46,34,2610,linen)
 }else if(id==='west'){
 box(x+25,top/2,z+d/2,40,top,d,oak);box(x+75,1010,z+d-115,75,35,135,black)
 }
}
root=scene
box(W/2,-99,D/2,W+300,180,D+300,dark)
for(let j=0;j<25;j++){
 let m=box(j*280+140,-5,D/2,278,10,D,oak)
 m.material=mat(oak).clone();m.material.color.setScalar(.78+random()*.22)
}
for(let x=0;x<4;x++)for(let z=0;z<4;z++)box(287.5+x*575,1,237.5+z*475,572,3,472,stone)
box(5850,7,1300,2050,14,1700,stone,6)
for(let j=0;j<5;j++)for(let s of [-1,1])box(5850,15,1300+s*(780-j*17),2000,2,6,linen)
function sprig(x,y,z,clay=black){
 ball(x,y+94,z,100,100,100,clay);cyl(x,y+188,z,37,48,clay,46)
 for(let i=-1;i<=1;i++){
 let a=i*.58+.13
 cyl(x+110*Math.sin(a),y+202+110*Math.cos(a),z,3,224,dark).rotation.z=-a
 for(let j=0;j<10;j++){
 let t=75+16*j,s=j%2?1:-1
 ball(x+t*Math.sin(a)+s*18,y+192+t*Math.cos(a),z+random()*32,12,39,9,'#667047').rotation.z=-s*.85
 }
 }
}
function tap(x,y,z){cyl(x,y+120,z,13,240,black);box(x,y+235,z+75,26,26,176,black,9);cyl(x,y+211,z+150,13,50,black)}
function art(){
 box(900,1560,-14,1050,760,40,dark)
 box(900,1560,9,1010,720,8,linen)
 ball(1030,1650,16,128,128,4,'#bb7752')
 for(let j=0;j<3;j++)ball(750+j*155,1420-j*34,23+j*7,320,170-j*28,5,[stone,"#ba8d68","#995d3c"][j])
}
const objects=[];let printGroup
for(let a of items){
 const {id,x,z,w,d}=a
 objects.push(group(x,z));root.name=id
 switch(id){
 case 'kitchen':
 box(1250,440,296,w,860,580,dark)
 for(let j=0;j<4;j++){
 let X=312.5+j*625
 if(!j)box(X,1650,290,623,1570,560,oak)
 if(j){
 box(X,2010,190,620,850,375,"#e5d8c3",6);box(X,1578,298,610,12,100,glow)
 for(let k=0;k<3;k++)box(X,217+k*260,598,619,254,36,oak,6)
 }else{
 box(X,1610,592,619,1640,44,oak,5);box(570,1140,617,17,470,6,black)
 }
 }
 box(1562,887,310,1875,54,620,stone,12)
 box(930,916,330,490,12,400,black,6);box(930,923,330,440,7,350,'#817c70')
 tap(930,912,77)
 box(2030,924,312,310,20,500,black,8)
 for(let u of [2030])for(let v of [180,430])cyl(u,936,v,95,5,'#585550')
 sprig(1460,914,320)
 break
 case 'closet':
 box(w/2,1230,320,w,2460,560,dark)
 for(let j=0;j<4;j++){box(262.5+j*525,1240,22,520,2430,43,oak,5);box(262+j*525+(j%2?-213:213),1090,2,16,630,4,black)}
 break
 case 'sofa':
 {const sofa=root;printGroup=group(x,z);art();root=sofa}box(910,130,440,1690,190,740,dark,55)
 box(910,425,135,w,730,250,linen,112)
 for(let j of [95,1725])box(j,360,450,190,600,820,linen,90)
 for(let j of [510,1310]){
 box(j,315,536,798,270,655,linen,96)
 box(j,586,270,800,510,200,linen,92).rotation.x=-.14
 let p=box(j===510?400:1420,605,470,408,389,162,j===510?sage:white,81)
 p.rotation.set(-.26,.12,j===510?.19:-.19)
 }
 break
 case 'bed':
 box(1070,144,750,w,260,d,oak,38);box(2095,490,750,90,940,d,oak,30)
 box(1030,352,750,2040,230,1450,white,90)
 box(790,480,750,1560,172,1490,linen,78)
 box(439,570,750,530,48,1490,sage,22)
 for(let i=0;i<14;i++)box(206+i*36,595,750,6,3,1470,'#aaac90')
 for(let j of [390,1110])box(1795,548,j,470,210,680,white,99).rotation.z=.15
 break
 case 'screen':for(let i=0;i<12;i++)box(25+i*75,1075,30,36,2150,60,oak,4);break
 case 'coffee':case 'table':{
 let h=id==='table'?750:350
 cyl(w/2,h/2,d/2,w*.19,h-40,dark,w*.29);cyl(w/2,h-20,d/2,w/2,40,id==='table'?oak:dark)
 if(h===350){sprig(435,h,280,stone);box(225,370,430,197,38,148,linen,4).rotation.y=.24}
 else ball(425,779,425,145,35,145,stone)
 break}
 case 'chair':case 'chair2':
 for(let u of [45,375])for(let v of [45,385])cyl(u,223,v,18,446,dark,13)
 box(210,455,215,420,78,420,linen,36)
 for(let u of [38,382])cyl(u,610,id==='chair'?30:400,19,340,dark)
 box(210,770,id==='chair'?30:400,420,145,52,oak,25);break
 case 'night':
 cyl(185,223,190,180,446,dark);cyl(185,529,190,38,172,black);ball(185,676,190,122,116,122,glow);break
 case 'wc':
 box(210,479,85,405,830,170,white,30);box(210,800,174,145,74,8,stone)
 box(210,290,375,410,364,565,white,165);box(210,485,384,420,50,540,white,24);break
 case 'sink':
 box(310,550,235,620,500,464,oak,14);box(310,827,235,620,64,470,stone,20)
 cyl(310,908,274,190,120,white,140);cyl(310,969,274,157,4,stone);tap(310,850,40)
 ball(310,1550,20,300,380,18,'#afbbba');break
 case 'shower':
 box(450,28,450,900,50,900,white,20);cyl(460,55,460,55,7,black)
 box(892,1010,450,14,2020,900,glass);box(892,2025,450,15,15,900,black)
 cyl(440,1500,45,12,1300,black);box(440,2140,230,23,23,390,black);cyl(440,2110,414,140,36,black);break
 }
}
root=scene
const lamps=group()
for(let [x,z] of lights){
 if(x===3455||x===5360){
 cyl(x,2370,z,5,660,black);ball(x,1850,z,245,210,245,glow)
 for(let j=-9;j<=9;j++)cyl(x,1850+j*20,z,246*Math.sqrt(1-(j/10.5)**2),3,stone)
 }else spots.push(cyl(x,2670,z,70,50,glow))
}
const ceiling=box(W/2,H+12,D/2,W,24,D,linen);ceiling.castShadow=false
scene.add(new T.HemisphereLight(0xfff6e8,0xe5d6c6,1.85))
const sun=new T.DirectionalLight(0xffebce,2.1)
sun.position.set(7900,8000,5700);sun.target.position.set(3500,0,2000)
scene.add(sun,sun.target);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-4800,right:4800,top:4600,bottom:-4600,near:1,far:20000})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=3;sun.shadow.radius=8
const iso=new T.OrthographicCamera(-1,1,1,-1,1,60000),eye=new T.PerspectiveCamera(73,1,10,25000)
const controls=new OrbitControls(iso,canvas)
controls.maxPolarAngle=Math.PI*.49;controls.minZoom=.5;controls.maxZoom=6
let mode,hidden=false,cam,dirty=true
function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight,aspect=w/h
 renderer.setSize(w,h,false);eye.aspect=aspect;eye.updateProjectionMatrix()
 let span=Math.max(mode===1?5600:7600,(mode===1?7900:9100)/aspect)
 Object.assign(iso,{top:span/2,bottom:-span/2,left:-span*aspect/2,right:span*aspect/2})
 iso.updateProjectionMatrix();dirty=true
}
new ResizeObserver(resize).observe(canvas)
controls.addEventListener('change',()=>dirty=true)
const buttons=[...document.querySelectorAll('[data-mode]')]
function view(i){
 mode=i;cam=i===2?eye:iso;controls.enabled=i!==2
 controls.target.set(W/2,i===1?0:800,D/2)
 iso.position.copy(controls.target).add(i===1?new T.Vector3(0,10000,1):new T.Vector3(-4200,8300,9800))
 iso.zoom=1;controls.update()
 eye.position.set(2720,1580,1770);eye.rotation.order='YXZ';eye.lookAt(5850,1030,1370)
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.querySelector('#walk').hidden=i!==2
 document.querySelector('#hint').textContent=i===2?'Тяните для обзора · WASD или стрелки для движения':'Тяните для вращения · Колесо для масштаба · Правая кнопка для сдвига'
 resize()
}
buttons.forEach((b,i)=>b.onclick=()=>view(i))
const toggle=document.querySelector('#walls')
toggle.onclick=()=>{hidden=!hidden;toggle.textContent=hidden?'Показать стены':'Скрыть стены';dirty=true}
document.querySelector('#reset').onclick=()=>view(mode)
const stage=document.querySelector('#stage')
document.querySelector('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen()
let drag
canvas.onpointerdown=e=>{canvas.focus({preventScroll:true});if(mode===2){drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}}
canvas.onpointermove=e=>{
 if(!drag)return
 eye.rotation.y-=(e.clientX-drag[0])*.005
 eye.rotation.x=T.MathUtils.clamp(eye.rotation.x-(e.clientY-drag[1])*.005,-1.45,1.45)
 drag=[e.clientX,e.clientY];dirty=true
}
canvas.onlostpointercapture=()=>drag=null
const keys=new Set()
window.addEventListener('keydown',e=>{if(mode===2&&stage.contains(document.activeElement)&&/^(Arrow|Key[WASD])/.test(e.code)){keys.add(e.code);e.preventDefault()}})
window.addEventListener('keyup',e=>keys.delete(e.code));window.onblur=()=>keys.clear()
for(let b of document.querySelectorAll('[data-step]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.step)}
 b.onlostpointercapture=()=>keys.delete(b.dataset.step)
}
let last=0
function frame(t){
 let step=Math.min(45,(t-last)*1.6);last=t
 if(mode===2&&keys.size){
 let k=(a,b)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b))
 let delta=new T.Vector3(k('D','Right')-k('A','Left'),0,k('S','Down')-k('W','Up')).normalize().multiplyScalar(step).applyAxisAngle(new T.Vector3(0,1,0),eye.rotation.y)
 let p=eye.position
 if(free(p.x+delta.x,p.z))p.x+=delta.x
 if(free(p.x,p.z+delta.z))p.z+=delta.z
 dirty=true
 }
 if(!dirty)return
 dirty=false
 let v=iso.position.clone().sub(controls.target).normalize()
 for(let [id,g] of Object.entries(shell))g.visible=!hidden&&(mode===2||!({south:v.z,north:-v.z,east:v.x,west:-v.x}[id]>.06))
 printGroup.visible=shell.north.visible;spots.forEach(o=>o.visible=mode===2);lintels.forEach(o=>o.visible=mode===2);lamps.visible=mode!==1;ceiling.visible=mode===2&&!hidden
 renderer.render(scene,cam)
}
view(0);renderer.setAnimationLoop(frame)
export function inspect(){return {mode,hidden,position:cam.position.toArray(),zoom:cam.zoom,target:controls.target.toArray(),objects:objects.map(o=>{let b=new T.Box3().setFromObject(o,true);return [o.name,b.min.x,b.min.z,b.max.x,b.max.z]})}}
// Feathered occlusion below freestanding pieces.
const shade=document.createElement('canvas');shade.width=shade.height=128
const pen=shade.getContext('2d')
const grad=pen.createRadialGradient(64,64,5,64,64,64)
grad.addColorStop(0,'rgba(40,23,10,.48)');grad.addColorStop(.58,'rgba(52,28,14,.28)');grad.addColorStop(1,'rgba(40,20,10,0)')
pen.fillStyle=grad;pen.fillRect(0,0,128,128)
const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false})
root=scene
for(let {x,z,w,d,id} of items){
 if(['screen','shower'].includes(id))continue
 let m=mesh(new T.PlaneGeometry(w*1.52,d*1.64),x+w/2,['coffee','sofa'].includes(id)?17:4,z+d/2,ao)
 m.rotation.x=-Math.PI/2;m.castShadow=false
}
const mobileHint=()=>{if(mode!==2&&matchMedia('(pointer:coarse)').matches)document.querySelector('#hint').textContent='Одним пальцем вращайте модель, двумя меняйте масштаб и положение.'}
buttons.forEach(b=>b.addEventListener('click',mobileHint));mobileHint()
