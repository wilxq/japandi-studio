import {zones,area} from './model.mjs'
import {plan,titles} from './plans.mjs'
const el=id=>document.getElementById(id)
el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
document.querySelector('nav').onclick=()=>{if(document.querySelector('nav.open'))el('menu').click()}
titles.forEach((name,i)=>{
 let b=document.createElement('button');b.textContent=name;el('tabs').append(b)
 b.onclick=()=>{
 for(let node of el('tabs').children)node.setAttribute('aria-pressed',node===b)
 el('sheet').innerHTML=plan(i)
 el('save').href='plans/0'+(i+1)+'.svg'
 el('key').textContent=['Функциональные зоны · Вход слева, окно справа','Размеры в миллиметрах · Проёмы 950 и 800 мм','Кровать 140 × 200 см · Стол Ø 85 см · Шкаф 210 см','Охра — светильники, синий — розетки, красный — выключатели. Показаны ориентировочные точки, без трасс и привязок по высоте.'][i]
 }
})
el('tabs').firstChild.click()
for(let z of [...zones,{name:'Итого',area}])el('areas').innerHTML+='<div>'+z.name+'<span>'+z.area.toFixed(2).replace('.',',')+' м²</span></div>'
for(let [n,desc,c] of [['Светлый дуб','Пол и рейки','#c59769'],['Штукатурка','Стены','#e1d8c8'],['Лён','Шторы и постель','#efe4d2'],['Травертин','Фактура керамогранита','#d4c4ae'],['Шалфей','Плед и подушки','#909275'],['Орех','Журнальный столик','#73503a']]){
 el('palette').innerHTML+='<div><div class="tile" style="background-color:'+c+'"></div>'+n+'<aside>'+desc+'<br>'+c.toUpperCase()+'</aside></div>'
}
import('./scene.mjs').catch(e=>{el('hint').textContent='Для просмотра модели включите WebGL 2 в браузере.';console.error(e)})
