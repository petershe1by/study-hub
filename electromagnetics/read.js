const q=s=>document.querySelector(s),phase=q('#phase'),dialog=q('dialog');
if(phase)phase.oninput=()=>{let u=Number(phase.value)*Math.PI/180;q('#val').textContent=phase.value+'°';[[3,4,0],[3,4,180],[3,3,45],[3,4,-135]].forEach(([a,b,d],i)=>{q('#dot'+i).setAttribute('cx',82+165*i+15*a*Math.cos(u));q('#dot'+i).setAttribute('cy',84-15*b*Math.cos(u+d*Math.PI/180))})};
for(let im of document.querySelectorAll('figure img')){im.onclick=()=>{q('dialog img').className='';q('dialog img').src=im.src;dialog.showModal()};im.onkeydown=e=>{if(e.key=='Enter')im.click()}}
q('dialog img').onclick=e=>e.target.classList.toggle('big');q('dialog button').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
