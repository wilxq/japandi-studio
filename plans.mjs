import {W,D,pieces,openings,zones,items,lights,sockets,switches} from './model.mjs'
export const titles=['Исходный план','Размеры','Мебель','Электрика']
const rect=(x,z,w,d,c='none',r=0)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" rx="'+r+'" fill="'+c+'"/>'
const line=(x,y,u,v)=>`<path d="M${x} ${y}L${u} ${v}"/>`
const dot=(x,y,r,c='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,t,size=142)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#403b31" stroke="none" font-family="Arial" font-size="${size}">${t}</text>`
function dim(a,b,y,vertical=false){
 return `<g transform="rotate(${vertical?90:0})">`+line(a,y,b,y)+[a,b].map(n=>line(n,y-90,n,y+90)+line(n-45,y+45,n+45,y-45)).join('')+label((a+b)/2,y-55,b-a,125)+'</g>'
}
function furniture({id,x,z,w,d}){
 let f=rect(0,0,w,d,'#eee7db',30)
 const R=(...a)=>f+=rect(...a)
 if(['table','coffee'].includes(id)) f=dot(w/2,d/2,w/2,'#d7bfa1')
 if(id==='bed'){R(60,40,w-180,d-80,'#fff',80);R(70,50,1450,d-100,'#e1ddcf',50);for(let j of [80,780])R(1550,j,420,630,'none',80)}
 if(id==='sofa')for(let j of [140,910]){R(j,200,770,640,'white',70);R(j,20,770,180,'none',60)}
 if(id==='kitchen'){for(let i=1;i<4;i++)f+=line(i*625,0,i*625,d);R(690,100,490,410,'#fff',65);R(1875,70,310,480,'#ccc');for(let i of [2030])for(let j of [200,420])f+=dot(i,j,85)}
 if(id==='closet')for(let j=0;j<w;j+=525)f+=line(j,0,j+525,d)+line(j+525,0,j,d)
 if(id==='wc'||id==='sink')R(40,70,w-80,d-110,'white',180)
 if(id==='shower')f+=line(0,0,w,d)+line(0,d,w,0)+dot(450,450,50,'white')
 return `<g transform="translate(${x} ${z})">${f}</g>`
}
export function plan(i){
 const [entry,bath,win]=openings
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-850 -880 8700 5800" stroke="#484338" fill="none" stroke-width="14"><title>JAPANDI STUDIO · ${titles[i]} · Демонстрационная схема</title><g id="oas-rooms" stroke="none">`
 s+=zones.map(({x,z,w,d},j)=>rect(x,z,w,d,i===0?['#eee8df','#dedfd6','#f4eee4','#e7e2d7','#ebdfce'][j]:'#faf8f3')).join('')
 s+='</g><g id="oas-walls">'+pieces.map(a=>rect(a.x,a.z,a.w,a.d,'#393831')).join('')+'</g><g id="oas-openings">'
 s+=rect(W+45,win.z,60,win.d)+line(W,win.z+win.d/2,W+150,win.z+win.d/2)
 s+=`<path d="M0 ${entry.z}h${entry.size}a${entry.size} ${entry.size} 0 0 1 -${entry.size} ${entry.size}" />`
 s+=line(bath.x-800,bath.z+50,bath.x+bath.w,bath.z+50)+line(bath.x,bath.z+50,bath.x+90,bath.z-20)+line(bath.x,bath.z+50,bath.x+90,bath.z+120)
 s+='</g><g id="oas-circulation"/><g id="oas-labels">'
 if(!i)zones.forEach(({x,z,w,d,name,area})=>s+=label(x+w/2,z+d/2-35,name)+label(x+w/2,z+d/2+185,area.toFixed(2).replace('.',',')+' м²'))
 if(i===1){
 s+=dim(0,W,-500)+dim(0,D,510,true)+dim(0,2300,1600)+dim(0,1900,-2040,true)
 for(let [a,b] of [[0,bath.x],[bath.x,bath.x+bath.w],[bath.x+bath.w,W]])s+=dim(a,b,4510)
 for(let o of [entry,win])for(let [a,b] of [[0,o.z],[o.z,o.z+o.d],[o.z+o.d,D]])s+=dim(a,b,o===win?-7470:310,true)
 s+=label(4500,2100,'H = 2700 мм · Перегородки 100 мм')
 }
 if(i>=2)s+='<g opacity="'+(i===2?1:.35)+'">'+items.map(furniture).join('')+'</g>'
 if(i===3){
 for(let [x,z] of lights)s+='<g stroke="#b36921" stroke-width="24">'+dot(x,z,100,'white')+line(x-70,z-70,x+70,z+70)+line(x-70,z+70,x+70,z-70)+'</g>'
 for(let [x,z] of sockets)s+='<g stroke="#335e6e" stroke-width="23">'+dot(x,z,85,'white')+line(x-25,z-40,x-25,z+40)+line(x+25,z-40,x+25,z+40)+'</g>'
 for(let [x,z] of switches)s+='<g stroke="#934939" stroke-width="26">'+dot(x,z,55,'white')+line(x,z,x+120,z-120)+'</g>'
 s+=dot(1400,4470,82)+line(1345,4415,1455,4525)+line(1345,4525,1455,4415)+label(2000,4520,'Светильник')+dot(3100,4470,82)+line(3075,4430,3075,4510)+line(3125,4430,3125,4510)+label(3600,4520,'Розетка')+dot(4450,4470,55)+line(4450,4470,4570,4350)+label(5170,4520,'Выключатель')
 }
 return s+'</g>'+label(W/2,4850,'JAPANDI STUDIO     /     0'+(i+1)+'     '+titles[i]+'     /     Демо · Требует проверки специалистом',113)+'</svg>'
}
