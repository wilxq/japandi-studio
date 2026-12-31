const sheet=document.querySelector('#sheet')
const trigger=document.createElement('button')
trigger.className='expandPlan'
trigger.textContent='Увеличить чертёж ⤢'
sheet.after(trigger)
const dialog=document.createElement('dialog')
dialog.id='reader'
dialog.setAttribute('aria-labelledby','readerName')
dialog.innerHTML='<div class="toolsPlan"><strong class="name" id="readerName"></strong><button aria-label="Уменьшить">−</button><output></output><button aria-label="Увеличить">+</button><button>Весь лист</button><button aria-label="Закрыть чертёж">×</button></div><div class="paper" tabindex="0" aria-label="Чертёж"></div><div class="guide">Тяните лист пальцем или мышью. Для масштаба используйте два пальца или кнопки.</div>'
document.body.append(dialog)
const paper=dialog.querySelector('.paper'),[minus,plus,fit,close]=dialog.querySelectorAll('button')
let scale=1,svg,base,old
const points=new Map()
function zoom(value,x=paper.clientWidth/2,y=paper.clientHeight/2){
 const next=Math.max(1,Math.min(10,value)),r=next/scale
 const left=(paper.scrollLeft+x)*r-x,top=(paper.scrollTop+y)*r-y
 scale=next
 svg.style.width=base*scale+'px'
 paper.scrollTo(left,top)
 dialog.querySelector('output').textContent=Math.round(scale*100)+'%'
 minus.disabled=scale<=1;plus.disabled=scale>=10
}
function layout(){
 const v=svg.viewBox.baseVal
 base=Math.min(paper.clientWidth-16,(paper.clientHeight-16)*v.width/v.height)
 scale=1;paper.scrollTo(0,0)
 zoom(Math.max(1,Math.ceil(v.width*15/(125*base))),0,0)
}
sheet.onclick=trigger.onclick=()=>{
 svg=sheet.querySelector('svg').cloneNode(true)
 svg.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))
 paper.replaceChildren(svg)
 dialog.querySelector('.name').textContent=document.querySelector('#tabs [aria-pressed=true]').textContent
 old=document.body.style.overflow;document.body.style.overflow='hidden'
 dialog.showModal();layout()
}
dialog.onclose=()=>{points.clear();document.body.style.overflow=old;trigger.focus({preventScroll:true})}
minus.onclick=()=>zoom(scale/1.4)
plus.onclick=()=>zoom(scale*1.4)
fit.onclick=()=>zoom(1,0,0)
close.onclick=()=>dialog.close()
window.addEventListener('resize',()=>{if(dialog.open)layout()})
paper.onpointerdown=e=>{paper.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
paper.onlostpointercapture=e=>points.delete(e.pointerId)
const distance=([a,b])=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
paper.onpointermove=e=>{
 const prev=points.get(e.pointerId)
 if(!prev)return
 const before=[...points.values()]
 points.set(e.pointerId,e)
 if(points.size===1)paper.scrollBy(prev.clientX-e.clientX,prev.clientY-e.clientY)
 if(points.size===2&&distance(before)>0){
 const box=paper.getBoundingClientRect(),[a,b]=before
 zoom(scale*distance([...points.values()])/distance(before),(a.clientX+b.clientX)/2-box.left,(a.clientY+b.clientY)/2-box.top)
 }
}
