import {items} from './model.mjs'
import {plan} from './plans.mjs'
const titles=['Общий вид','Прихожая','Кухня','Обеденный стол','Гостиная','У окна','Спальная зона','Вид от кровати','Санузел','Душевая']
const number=i=>String(i+1).padStart(2,'0')
const src=i=>'renders/'+number(i)+(i<2?'.jpeg':'.png')
const tour=document.querySelector('#tour')
tour.innerHTML=`<div class="spread"><button class="heroPic" aria-label="Открыть на весь экран"><img alt=""><span>⤢</span></button>
<div class="side"><div class="caption"><h3 aria-live="polite"></h3><span></span></div>
<div class="map">${plan(2)}</div><div class="turn"><button aria-label="Предыдущий кадр">←</button><button aria-label="Следующий кадр">→</button></div></div></div>
<div class="strip">${titles.map((t,i)=>'<button aria-label="'+t+'"><img loading="lazy" src="'+src(i)+'" alt=""></button>').join('')}</div>
<dialog aria-label="Визуализации"><button class="exit" aria-label="Закрыть">×</button><img alt=""><div class="turn"><button aria-label="Назад">←</button><span aria-live="polite"></span><button aria-label="Далее">→</button></div></dialog>`
const find=s=>tour.querySelector(s),dialog=find('dialog'),map=find('.map'),strip=find('.strip')
map.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))
const pins=['closet','kitchen','table','sofa','bed','wc'].map((id,j)=>{
 const {x,z,w,d}=items.find(a=>a.id===id),i=[1,2,3,4,6,8][j]
 const pin=document.createElement('button')
 pin.className='pin';pin.textContent=number(i)
 pin.title=titles[i];pin.setAttribute('aria-label',titles[i])
 pin.style.left=(x+w/2+850)/87+'%';pin.style.top=(z+d/2+880)/58+'%'
 pin.onclick=()=>select(i);map.append(pin);return pin
})
let index=0
function select(i){
 index=(i+10)%10
 const label=titles[index],pos=number(index)+' / 10'
 for(const img of tour.querySelectorAll('.heroPic img,dialog img')){img.src=src(index);img.alt=label}
 find('.caption h3').textContent=label;find('.caption span').textContent=pos
 find('dialog span').textContent=label+'　'+pos
 ;[...strip.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===index))
 pins.forEach((pin,j)=>pin.setAttribute('aria-pressed',j===[-1,0,1,2,3,3,4,4,5,5][index]))
}
for(const [i,el] of [...strip.children].entries())el.onclick=()=>select(i)
tour.querySelectorAll('.turn button').forEach((b,j)=>b.onclick=()=>select(index+(j%2?1:-1)))
find('.heroPic').onclick=()=>{dialog.showModal();document.body.style.overflow='hidden'}
find('.exit').onclick=()=>dialog.close()
dialog.onclose=()=>document.body.style.overflow=''
tour.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1))}}
let start
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)select(index-Math.sign(dx))}
select(0)
