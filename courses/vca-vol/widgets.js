// Zes labs. Hulpfuncties staan in engine/widgets-core.html.
(function(){
const nl=(x,d)=>(+x).toFixed(d==null?0:d).replace('.',',');
const ok=(b,t)=>'<b style="color:var('+(b?'--ok':'--bad')+')">'+t+'</b>';
// bouwt schuiven: [naam, label, min, max, stap, start, eenheid, functie voor weergave]
function lab(box,sl,draw,graph){
 box.innerHTML='<div class="ixctrl">'+sl.map(s=>'<label style="flex:1 1 210px;flex-wrap:wrap">'+s[1]+' <b class="v-'+s[0]+'"></b><input type="range" class="'+s[0]+'" min="'+s[2]+'" max="'+s[3]+'" step="'+s[4]+'" value="'+s[5]+'" aria-label="'+s[1]+'"></label>').join('')+'</div>'+(graph?'<div class="ixgrid"><svg class="ixsvg"></svg><div class="ixread"></div></div>':'<div class="ixread"></div>');
 const svg=box.querySelector('svg'),read=box.querySelector('.ixread');
 const go=()=>{const v={};sl.forEach(s=>{v[s[0]]=+box.querySelector('.'+s[0]).value;box.querySelector('.v-'+s[0]).textContent=s[7]?s[7](v[s[0]]):nl(v[s[0]],s[4]<1?1:0)+' '+s[6]});draw(v,read,svg)};
 box.querySelectorAll('input').forEach(i=>i.addEventListener('input',rafd(go)));reg(box,go);go()}

WIDGETS.risicolab=function(box){
 const W=[[0.5,'bijna ondenkbaar'],[1,'onwaarschijnlijk'],[3,'ongewoon'],[6,'goed mogelijk'],[10,'te verwachten']],B=[[0.5,'heel zelden'],[1,'enkele keren per jaar'],[2,'maandelijks'],[3,'wekelijks'],[6,'dagelijks'],[10,'voortdurend']],E=[[1,'gering, pleister'],[3,'letsel met verzuim'],[7,'blijvend letsel'],[15,'een dode'],[40,'meerdere doden']];
 const s=a=>i=>a[i][0].toString().replace('.',',')+' · '+a[i][1];
 lab(box,[['w','Waarschijnlijkheid',0,4,1,3,'',s(W)],['b','Blootstelling',0,5,1,4,'',s(B)],['e','Effect',0,4,1,2,'',s(E)]],(v,read)=>{
  const w=W[v.w][0],b=B[v.b][0],e=E[v.e][0],r=w*b*e;const k=r>400?'zeer hoog: werk stoppen':r>200?'hoog: direct verbeteren':r>70?'belangrijk: maatregelen nodig':r>20?'mogelijk risico: aandacht':'laag';
  setMath(read,line('Score','\\('+tnum(w,1).replace('.','{,}')+'\\times'+tnum(b,1).replace('.','{,}')+'\\times'+e+'='+nl(r,r%1?1:0).replace(',','{,}')+'\\)')+line('Oordeel','<b>'+k+'</b>')+line('Let op','Een bronmaatregel verlaagt de waarschijnlijkheid of het effect zelf. Taakroulatie verlaagt alleen de blootstelling per persoon.')+'<div class="hint">De getallen en klassen zijn een gangbare invulling van Fine en Kinney. Voor het examen hoef je alleen de drie factoren te kennen.</div>')})};

WIDGETS.ladderlab=function(box){
 lab(box,[['h','Stahoogte',1,9,0.5,4,'m'],['t','Statijd',0.5,5,0.5,3,'uur'],['f','Kracht',10,120,10,30,'N'],['w','Wind',0,9,1,3,'Beaufort']],(v,read)=>{
  const c=[['Stahoogte onder 5 m',v.h<5,v.h<=7.5],['Statijd onder 2 uur',v.t<2,v.t<=4],['Kracht onder 50 N',v.f<50,v.f<=100],['Wind niet boven 6',v.w<=6,v.w<=6]];
  const all=c.every(x=>x[1]),mid=c.every(x=>x[2]);
  setMath(read,c.map(x=>line(ok(x[1],x[1]?'✓':'✗'),x[0])).join('')+line('Uitkomst',all?ok(true,'mag, als er geen veiliger middel past')+' en de ladder is gekeurd':mid?ok(false,'niet zonder meer')+': kies een steiger of hoogwerker (volgens de branchetabel alleen na overleg)':ok(false,'niet toegestaan')+': kies een ander arbeidsmiddel')+line('Reikwijdte','altijd maximaal 1 armlengte'))})};

WIDGETS.geluidlab=function(box){
 lab(box,[['l','Geluidsniveau',74,100,1,88,'dB(A)'],['t','Duur per dag',0.5,8,0.5,4,'uur']],(v,read,svg)=>{
  const d=v.l+10*Math.log10(v.t/8);const xs=[],ys=[],g=[];for(let t=0.25;t<=8.001;t+=0.25){xs.push(t);ys.push(v.l+10*Math.log10(t/8));g.push(87)}
  const P=plot(svg,320,210,{l:40,r:10,t:12,b:36},xs,[ys,g,xs.map(()=>85)],{xmin:0,xmax:8,ymin:65,ymax:102,xlabel:'\\text{uren per dag}',ylabel:'\\text{dagdosis dB(A)}',xticks:[[2,'2'],[4,'4'],[6,'6'],[8,'8']],yticks:[[70,'70'],[80,'80'],[85,'85'],[90,'90'],[100,'100']],colors:['var(--accent)','var(--bad)','var(--exam)']});
  svg.appendChild(el('circle',{cx:P.X(v.t),cy:P.Y(Math.max(65,d)),r:5,fill:'var(--ink)'}));
  const r=d>87?ok(false,'boven de grenswaarde')+' (gemeten zonder bescherming): geluid verlagen; met bescherming moet je onder 87 komen':d>=85?ok(false,'gehoorbescherming verplicht')+', gebied markeren en plan maken':d>=80?'<b>voorlichting en bescherming beschikbaar</b>':ok(true,'onder de onderste actiewaarde');
  setMath(read,line('Dagdosis','<b>'+nl(d,1)+' dB(A)</b>')+line('Gevolg',r)+line('Vuistregel','Halveer je de tijd, dan gaat er 3 dB af. Dezelfde winst haal je met een machine die 3 dB stiller is.')+'<div class="hint">Oranje lijn: 85. Rode lijn: 87.</div>')},true)};

WIDGETS.hijslab=function(box){
 lab(box,[['g','Last',0.5,6,0.5,2,'ton'],['b','Spreidhoek',0,150,5,60,'°']],(v,read,svg)=>{
  const F=v.g/(2*Math.cos(v.b*Math.PI/360));svg.innerHTML='';svg.setAttribute('viewBox','0 0 320 210');
  const L=95,a=v.b*Math.PI/360,dx=L*Math.sin(a),dy=L*Math.cos(a),x=160,y=26,bad=v.b>120,c=bad?'var(--bad)':'var(--accent)';
  svg.appendChild(el('path',{d:'M160 4V22',stroke:'var(--muted)','stroke-width':4}));svg.appendChild(el('circle',{cx:x,cy:y,r:6,fill:'none',stroke:'var(--ink)','stroke-width':3}));
  const w=2+Math.min(7,F*1.3);[-1,1].forEach(s=>svg.appendChild(el('path',{d:'M'+x+' '+(y+5)+'L'+(x+s*dx)+' '+(y+5+dy),stroke:c,'stroke-width':w,'stroke-linecap':'round'})));
  const bw=Math.max(60,2*dx+16);svg.appendChild(el('rect',{x:x-bw/2,y:y+5+dy,width:bw,height:44,rx:4,fill:'var(--soft)',stroke:'var(--ink)'}));svg.appendChild(el('text',{x:160,y:y+dy+32,'text-anchor':'middle','font-size':14,fill:'var(--ink)'},nl(v.g,1)+' ton'));
  setMath(read,line('Kracht per part','<b>'+nl(F,2)+' ton</b>')+line('Vergeleken','bij rechte parten was dat '+nl(v.g/2,2)+' ton, dus nu '+nl(F/(v.g/2)*100)+'%')+line('Oordeel',bad?ok(false,'niet toegestaan: meer dan 120°'):v.b===120?'<b>de uiterste grens: elk part draagt de hele last</b>':ok(true,'binnen de grens van 120°'))+'<div class="hint">Een langere hijsband maakt de hoek kleiner.</div>')},true)};

WIDGETS.gaslab=function(box){
 lab(box,[['o','Zuurstof',15,25,0.5,18,'vol%'],['l','Brandbaar gas',0,30,1,4,'% LEL'],['g','Giftige stof',0,200,10,40,'% van de grenswaarde']],(v,read)=>{
  const o=v.o>=19&&v.o<=21,l=v.l<10,g=v.g<100;const doe=[];if(v.o<19)doe.push('ventileren met lucht en opnieuw meten; een filtermasker helpt niet');if(v.o>21)doe.push('het zuurstoflek zoeken en ventileren; er is extra brandgevaar');if(!l)doe.push('iedereen eruit, bron wegnemen en ventileren');if(!g)doe.push('bron wegnemen en ventileren, daarna opnieuw meten');
  setMath(read,line(ok(o,o?'✓':'✗'),'Zuurstof: '+(v.o<19?'te laag, verstikkingsgevaar':v.o>21?'te hoog, brandgevaar':'goed'))+line(ok(l,l?'✓':'✗'),'Brandbaar gas: '+(l?'onder 10% LEL':'10% LEL of meer'))+line(ok(g,g?'✓':'✗'),'Giftige stof: '+(g?'onder de grenswaarde':'op of boven de grenswaarde'))+line('Uitkomst',o&&l&&g?ok(true,'de lucht is in orde')+'. Ook vergunning, mangatwacht en reddingsmiddelen moeten geregeld zijn.':ok(false,'niet naar binnen')+': '+doe.join('; ')+'.'))})};

WIDGETS.stralinglab=function(box){
 lab(box,[['r','Afstand tot de bron',1,8,0.5,2,'m'],['t','Tijd',5,60,5,30,'min']],(v,read,svg)=>{
  const f=(r,t)=>t/60/(r*r)*100;const xs=[],ys=[];for(let r=1;r<=8.001;r+=0.1){xs.push(r);ys.push(f(r,v.t))}
  const P=plot(svg,320,210,{l:40,r:10,t:12,b:36},xs,[ys],{xmin:1,xmax:8,ymin:0,ymax:100,xlabel:'\\text{afstand (m)}',ylabel:'\\text{dosis (\\%)}',xticks:[[1,'1'],[2,'2'],[4,'4'],[6,'6'],[8,'8']],yticks:[[0,'0'],[25,'25'],[50,'50'],[100,'100']]});
  const d=f(v.r,v.t);svg.appendChild(el('circle',{cx:P.X(v.r),cy:P.Y(d),r:5,fill:'var(--exam)'}));
  setMath(read,line('Dosis','<b>'+nl(d,1)+'%</b> van een uur op 1 meter')+line('Twee keer zo ver','op '+nl(2*v.r,v.r%1?0:0)+' meter wordt dat '+nl(d/4,1)+'%: vier keer minder')+line('Halve tijd','geeft '+nl(d/2,1)+'%: twee keer minder')+'<div class="hint">Afstand nemen helpt dus sneller dan korter blijven. Afscherming komt daar nog bij.</div>')},true)};
})();
