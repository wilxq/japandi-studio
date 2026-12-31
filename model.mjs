// Survey coordinates in mm, x east and z south. Rectangles start at their NW corner.
export const W=7000,D=4050,H=2700
export const walls=[
 ['north',-150,-150,7300,150],['south',-150,D,7300,150],
 ['west',-150,0,150,D],['east',W,0,150,D],
 ['bathE',2300,0,100,1900],['bathS',0,1900,2400,100]
].map(([id,x,z,w,d])=>({id,x,z,w,d,type_name:'IfcWall'}))
export const openings=[
 ['west',2450,950,0,2150],['bathS',1350,800,0,2100],['east',200,2050,350,2400]
].map(([id,start,size,sill,top])=>{
 const a=walls.find(v=>v.id===id),v=a.w<a.d
 return {id,start,size,sill,top,type_name:sill?'IfcWindow':'IfcDoor',x:a.x+(v?0:start),z:a.z+(v?start:0),w:v?a.w:size,d:v?size:a.d}
})
export const pieces=walls.flatMap(a=>{
 const b=openings.find(o=>o.id===a.id)
 if(!b)return [a]
 const k=a.w<a.d?'d':'w',p=k==='d'?'z':'x',end=b.start+b.size
 return [{...a,[k]:b.start},{...a,[p]:a[p]+end,[k]:a[k]-end}]
})
export const items=[
 ['shower',10,10,900,900],['wc',1100,10,420,660],['sink',1660,10,620,470],
 ['closet',150,3440,2100,600],['kitchen',2410,10,2500,620],
 ['table',3150,2130,850,850],['chair',3365,1640,420,430],['chair2',3365,3040,420,430],
 ['sofa',5020,40,1820,870],['coffee',5610,1260,660,660],
 ['bed',4840,2480,2140,1500],['night',6500,2010,370,380],
 ['screen',5560,2350,900,60]
].map(([id,x,z,w,d])=>({id,x,z,w,d,type_name:'IfcFurniture'}))
export const lights=[[1150,1150],[1100,2800],[3050,1050],[4350,1050],[3575,2555],[5360,1230],[5650,3300]]
export const sockets=[[250,3400],[2520,70],[3760,70],[4400,70],[4960,70],[6900,155],[6940,2300],[6930,4000],[3140,4000]]
export const switches=[[70,2250],[2250,2070],[2490,1840],[6930,2130]]
export const zones=[['Прихожая',0,2000,2400,D-2000],['Санузел',0,0,2300,1900],['Кухня и столовая',2400,0,2400,D],['Гостиная',4800,0,2200,2400],['Спальная зона',4800,2400,2200,D-2400]].map(([name,x,z,w,d])=>({name,x,z,w,d,area:w*d/1e6}))
export const area=(W*D-pieces.filter(p=>p.id.startsWith('bath')).reduce((n,p)=>n+p.w*p.d,0))/1e6
export const obstacles=[...items,...pieces]
export function free(x,z,r=200){
 return x>=r&&x<=W-r&&z>=r&&z<=D-r&&!obstacles.some(a=>Math.hypot(Math.max(a.x-x,0,x-a.x-a.w),Math.max(a.z-z,0,z-a.z-a.d))<r)
}
zones[0].area+=openings[1].w*openings[1].d/1e6
