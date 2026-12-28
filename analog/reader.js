const $=s=>document.querySelector(s)
const menu=$('#menu'), toc=$('#toc'), search=$('#find'), viewer=$('dialog')
const groups=[...toc.querySelectorAll('section')]
function setMenu(open){
 toc.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
 if(open) search.focus({preventScroll:true})
}
menu.onclick=()=>setMenu(!toc.classList.contains('open'))
document.addEventListener('click',e=>{
 if(e.target!==menu && (!toc.contains(e.target)||e.target.closest('a'))) setMenu(false)
})
function expand(section,open){
 section.querySelector('button')?.setAttribute('aria-expanded',String(open))
 section.lastElementChild.hidden=!open
}
for(const group of groups){
 const b=group.querySelector('button')
 if(b)b.onclick=()=>expand(group,group.lastElementChild.hidden)
}
function filter(){
 const q=search.value.toLowerCase().trim()
 for(const group of groups){
  const hit=group.querySelector('a').textContent.toLowerCase().includes(q)
  let any=false
  for(const el of group.lastElementChild.children){
   el.hidden=!hit&&!el.textContent.toLowerCase().includes(q)
   if(!el.hidden)any=true
  }
  group.hidden=!hit&&!any
  expand(group,q!==''&&any)
 }
 $('#empty').hidden=groups.some(g=>!g.hidden)
}
search.oninput=filter
search.onkeydown=e=>{
 if(e.key==='Enter')Array.from(toc.querySelectorAll('nav a')).find(a=>a.offsetHeight&&a.textContent.toLowerCase().includes(search.value.toLowerCase().trim()))?.click()
}
const headings=[...document.querySelectorAll('main h2,main h3')]
let current,waiting=false
function update(){
 waiting=false
 $('#progress').style.width=(100*scrollY/(document.documentElement.scrollHeight-innerHeight))+'%'
 const h=headings.findLast(x=>x.getBoundingClientRect().top<115)||headings[0]
 if(h===current)return
 current=h
 toc.querySelector('[aria-current]')?.removeAttribute('aria-current')
 const a=toc.querySelector('a[href="#'+h.id+'"]')
 if(!a)return
 a.setAttribute('aria-current','location')
 if(search.value||toc.classList.contains('open'))return
 const g=a.closest('section')
 for(const el of groups)expand(el,el===g)
 if(a.getBoundingClientRect().bottom>toc.getBoundingClientRect().bottom||a.getBoundingClientRect().top<toc.getBoundingClientRect().top)toc.scrollTop=a.offsetTop-130
}
addEventListener('scroll',()=>{if(!waiting){waiting=true;requestAnimationFrame(update)}},{passive:true})
update()
const img=$('dialog img'), zoom=$('#zoom'), caption=$('dialog p')
function setZoom(active){
 viewer.classList.toggle('zoomed',active)
 zoom.textContent=active?'适应窗口':'放大'
}
zoom.onclick=img.onclick=()=>setZoom(!viewer.classList.contains('zoomed'))
$('#close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!viewer.open)setMenu(false)})
$('main').addEventListener('click',e=>{
 const a=e.target.closest('a[href^="assets/"]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!viewer.showModal)return
 e.preventDefault()
 const match=a.href.match(/(ch\d+|review)_p0*(\d+)\.jpg$/)
 const y26=a.href.match(/y26_(\d+)_(\d+)\.jpg$/)
 const label=y26?'26 年 · '+document.getElementById('pdf26-'+y26[1]).textContent.split(' · ')[0]+' · 第 '+y26[2]+' 页':match?(match[1]==='review'?'25 年期末复习':match[1]==='ch07'?'第 7–8 章':'第 '+Number(match[1].slice(2))+' 章')+' · 第 '+match[2]+' 页':a.textContent
 caption.textContent=img.alt=a.querySelector('img')?.alt||label
 $('dialog a').href=img.src=a.href
 setZoom(false)
 viewer.showModal()
})
