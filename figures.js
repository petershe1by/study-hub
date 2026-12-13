// Line drawings for the shelf. All reading links work without JavaScript.
function draw(id,tag,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
 document.getElementById(id).append(el);
}
const {sin,cos,PI}=Math;
for(let i=-6;i<=6;i++){
 draw('wave','path',{d:'M10 '+(80+i*11)+'H490',opacity:0.09});
}
for(let i=0;i<=42;i++){
 draw('wave','path',{d:'M'+(19+i*11)+' 9v142',opacity:0.075});
}
for(let i=-10;i<=10;i++){
 let points=[];
 for(let x=0;x<=480;x+=2){
  let a=PI*x/480;
  let y=80+sin(a)*(54*sin(5*a+i*.115)+i*1.6);
  points.push((x+10)+','+y.toFixed(2));
 }
 draw('wave','polyline',{points:points.join(' '),opacity:i===0?1:.52,'stroke-width':i===0?2:.8});
}
for(let x of [10,250,490])draw('wave','circle',{cx:x,cy:x===250?134:80,r:3.4,fill:'currentColor'});
for(let i=0;i<18;i++){
 draw('field','ellipse',{cx:80,cy:92,rx:74,ry:32,transform:'rotate('+i*10+' 80 92)'});
 draw('ripple','circle',{cx:78,cy:94,r:9+4*i});
 draw('ripple','circle',{cx:125,cy:94,r:9+4*i});
}
for(let i=-8;i<=8;i++){
 let a=PI*i/17;
 draw('globe','ellipse',{cx:78,cy:90+70*sin(a),rx:70*cos(a),ry:13*cos(a),transform:'rotate(28 78 90)'});
 if(i>=0)draw('globe','ellipse',{cx:78,cy:90,rx:70*cos(a),ry:70,transform:'rotate(28 78 90)'});
}

const lattice = document.getElementById('lattice');
if (lattice) {
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 6; col++) {
      const x = col * 28 + (row % 2) * 14;
      const y = row * 24 + 12;
      draw('lattice', 'path', {d: 'M'+x+' '+y+'h28m-28 0 14 24m-14-24-14 24', opacity: .64});
      draw('lattice', 'circle', {cx:x, cy:y, r:3, fill:'currentColor'});
    }
  }
}
