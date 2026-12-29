const language=document.getElementById('lang'),quiz=document.getElementById('test');
function changeMode(en){
 document.body.classList.toggle('enonly',en);
 language.textContent=en?'英中对照':'English only';
 language.setAttribute('aria-pressed',en);
 try{localStorage.setItem('emReviewLang',en?'en':'both')}catch{}
}
language.onclick=()=>changeMode(!document.body.classList.contains('enonly'));
try{changeMode(localStorage.getItem('emReviewLang')==='en')}catch{}
quiz.onclick=()=>{
 const test=document.body.classList.toggle('hiddenanswers');
 document.querySelectorAll('details.solve').forEach(d=>d.open=!test);
 quiz.setAttribute('aria-pressed',test);
 quiz.textContent=test?'展开 · Read':'自测 · Test';
};
window.addEventListener('beforeprint',()=>document.querySelectorAll('details.solve').forEach(d=>d.open=true));
