// Eigen tekeningen (SVG) op basis van de theorie; de bundel zelf bevat geen afbeeldingen.
const FIGS=(function(){
 const INK='#172230',TEAL='#0f6e73',SOFT='#dfeeee',OR='#b4541a',RED='#c62828',GR='#2d7a3e',YE='#f7c600',BL='#1d5fa8',MU='#5b6878';
 const svg=(w,h,b)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w*2+'" height="'+h*2+'" font-family="Arial,Helvetica,sans-serif"><rect width="'+w+'" height="'+h+'" fill="#fff"/><defs><marker id="p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>'+b+'</svg>');
 const t=(x,y,s,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||14)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||INK)+'" font-weight="'+(o.b?700:400)+'">'+s+'</text>'};
 const F={};

 // arbeidshygienische strategie: vier treden, breed naar smal
 F.strategie=svg(640,300,[['1','Bron','Gevaar weghalen of vervangen','verf op waterbasis',TEAL,0],['2','Collectief','Techniek die iedereen beschermt','leuning, afzuiging, kap','#3b8a8e',50],['3','Individueel / organisatie','Blootstelling per persoon beperken','taakroulatie, kortere duur','#7a8fa3',100],['4','PBM','Laatste stap, voor het restrisico','helm, bril, masker',OR,150]].map((r,i)=>{const y=14+i*68,x=20+r[5];return '<rect x="'+x+'" y="'+y+'" width="'+(560-r[5])+'" height="58" rx="8" fill="'+r[4]+'"/>'+t(x+26,y+38,r[0],{fs:26,b:1,c:'#fff'})+t(x+54,y+25,r[1],{fs:17,b:1,a:'start',c:'#fff'})+t(x+54,y+45,r[2]+' · '+r[3],{fs:13,a:'start',c:'#fff'})}).join('')
  +'<path d="M608 20V276" stroke="'+INK+'" stroke-width="2.5" marker-end="url(#p)"/>'+'<text transform="translate(628 150) rotate(90)" font-size="13" text-anchor="middle" fill="'+INK+'">pas lager als hoger niet kan</text>');

 // borden
 const bx=[66,193,320,447,574];
 F.borden=svg(640,196,
  '<circle cx="66" cy="70" r="46" fill="#fff" stroke="'+RED+'" stroke-width="11"/><rect x="38" y="65" width="42" height="9" fill="#111"/><rect x="83" y="65" width="7" height="9" fill="#111"/><path d="M86 60q-7-8 0-15" stroke="#111" stroke-width="3" fill="none"/><path d="M34 38L98 102" stroke="'+RED+'" stroke-width="10"/>'
  +'<circle cx="193" cy="70" r="51" fill="'+BL+'"/><path d="M161 78a32 32 0 0 1 64 0z" fill="#fff"/><rect x="152" y="80" width="82" height="9" rx="4" fill="#fff"/><rect x="187" y="42" width="12" height="16" rx="3" fill="#fff"/>'
  +'<path d="M320 18L376 116H264z" fill="'+YE+'" stroke="#111" stroke-width="7" stroke-linejoin="round"/><path d="M326 42L306 78H320L312 104L338 68H323z" fill="#111"/>'
  +'<rect x="397" y="20" width="100" height="100" fill="'+GR+'"/><circle cx="452" cy="42" r="8" fill="#fff"/><path d="M450 54L438 76M450 54L466 66L478 60M438 76L452 86L446 108M438 76L424 96L410 96M448 58L430 60L422 72" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
  +'<rect x="524" y="20" width="100" height="100" fill="'+RED+'"/><rect x="560" y="50" width="26" height="58" rx="7" fill="#fff"/><path d="M573 50V36H590M573 40Q548 40 548 66" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'
  +[['Verbod','rond, rode rand'],['Gebod','rond, blauw'],['Waarschuwing','driehoek, geel'],['Redding','rechthoek, groen'],['Brandbestrijding','rechthoek, rood']].map((r,i)=>t(bx[i],150,r[0],{b:1,fs:15})+t(bx[i],170,r[1],{fs:12,c:MU})).join(''));

 // piramide van Bird
 F.piramide=svg(640,300,(function(){const L=[['1','ernstig ongeval',RED],['10','lichte ongevallen',OR],['30','gevallen van materiële schade','#8a6a00'],['600','bijna-ongevallen',TEAL]];let s='';const cx=210,top=16,h=64,k=0.62;L.forEach((r,i)=>{const y0=top+i*h,y1=y0+h-4,w0=(y0-top)*k,w1=(y1-top)*k;s+='<path d="M'+(cx-w0)+' '+y0+'L'+(cx+w0)+' '+y0+'L'+(cx+w1)+' '+y1+'L'+(cx-w1)+' '+y1+'z" fill="'+r[2]+'"/>'+t(cx,y0+(i?41:50),r[0],{fs:i?22:17,b:1,c:'#fff'})+'<path d="M'+(cx+(w0+w1)/2+6)+' '+(y0+34)+'H396" stroke="'+MU+'" stroke-dasharray="3 3"/>'+t(404,y0+39,r[1],{a:'start',fs:16,b:i===3})});return s})()+t(210,290,'daaronder: onveilige handelingen en situaties',{fs:13,c:MU})+'<path d="M24 268V30" stroke="'+INK+'" stroke-width="2" marker-end="url(#p)"/>');

 // ladder
 F.ladder=svg(640,330,(function(){const gx=60,gy=296,x0=248,y0=296,wx=310,wy=48; // helling 4:1
  const ex=x0+(296-14)/4,ey=14;const u=(f)=>[x0+(ex-x0)*f,y0+(ey-y0)*f];let s='<rect x="310" y="60" width="150" height="236" fill="#e6eaef" stroke="'+MU+'"/><path d="M40 296H600" stroke="'+INK+'" stroke-width="3"/>';
  s+='<path d="M310 60H460" stroke="'+INK+'" stroke-width="4"/>';const off=[13,3.2];
  s+='<path d="M'+x0+' '+y0+'L'+ex+' '+ey+'" stroke="'+OR+'" stroke-width="6" stroke-linecap="round"/><path d="M'+(x0-14)+' '+y0+'L'+(ex-14)+' '+ey+'" stroke="'+OR+'" stroke-width="6" stroke-linecap="round"/>';for(let i=1;i<15;i++){const p=u(i/15);s+='<path d="M'+p[0]+' '+p[1]+'h-14" stroke="'+OR+'" stroke-width="3"/>'}
  s+='<path d="M'+(x0+2)+' 310H308" stroke="'+TEAL+'" stroke-width="2" marker-start="url(#p)" marker-end="url(#p)"/>'+t(279,326,'¼ van de hoogte',{fs:13,c:TEAL,b:1});
  s+='<path d="M482 294V62" stroke="'+TEAL+'" stroke-width="2" marker-start="url(#p)" marker-end="url(#p)"/>'+t(492,180,'hoogte',{a:'start',c:TEAL,b:1});
  s+='<path d="M345 58V16" stroke="'+TEAL+'" stroke-width="2" marker-start="url(#p)" marker-end="url(#p)"/>'+t(354,42,'minstens 1 m boven uitstapniveau',{a:'start',c:TEAL,b:1});
  s+='<path d="M196 296A40 40 0 0 1 226 254" fill="none"/>'+'<path d="M290 296A42 42 0 0 0 258 255" stroke="'+INK+'" stroke-width="2" fill="none"/>'+t(271,287,'75°',{fs:13,b:1});
  s+=t(40,120,'gezicht naar de ladder',{a:'start',fs:13})+t(40,142,'3 contactpunten',{a:'start',fs:13})+t(40,164,'voet en top geborgd',{a:'start',fs:13});return s})());

 // vluchten bij gas
 F.wind=svg(640,290,'<path d="M150 145C260 90 420 50 600 40V250C420 240 260 200 150 145z" fill="#f3e6b0" stroke="#c9a227"/><circle cx="150" cy="145" r="12" fill="'+RED+'"/>'+t(150,178,'gaslek',{b:1,c:RED})
  +'<path d="M20 62H116" stroke="'+BL+'" stroke-width="4" marker-end="url(#p)"/>'+t(70,46,'windrichting',{c:BL,b:1})
  +'<circle cx="380" cy="120" r="8" fill="'+INK+'"/><path d="M380 129V152M366 138H394M380 152L370 172M380 152L390 172" stroke="'+INK+'" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M362 112V34Q362 18 344 18H200" stroke="'+GR+'" stroke-width="5" fill="none" marker-end="url(#p)"/>'+t(350,50,'1 dwars op de wind, 2 dan bovenwinds',{fs:12,b:1,c:GR,a:'end'})
  +'<path d="M408 140H540" stroke="'+RED+'" stroke-width="5" stroke-dasharray="9 6" marker-end="url(#p)"/>'+t(478,166,'fout: met de wind mee',{fs:13,b:1,c:RED})+t(478,215,'gaswolk',{c:'#8a6a00',b:1}));

 // besloten ruimte
 F.besloten=svg(640,320,'<path d="M20 120H620" stroke="'+INK+'" stroke-width="3"/><path d="M190 120V104H260V120" fill="none" stroke="'+INK+'" stroke-width="5"/><rect x="100" y="120" width="260" height="180" rx="14" fill="#eef2f6" stroke="'+INK+'" stroke-width="4"/><rect x="194" y="112" width="62" height="14" fill="#eef2f6"/>'
  +'<path d="M225 40V196" stroke="'+OR+'" stroke-width="3"/><path d="M180 104L225 34L270 104" fill="none" stroke="'+MU+'" stroke-width="5"/>'
  +'<circle cx="225" cy="196" r="13" fill="'+YE+'" stroke="'+INK+'" stroke-width="2"/><path d="M225 210V250M203 224H247M225 250L210 282M225 250L240 282" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/>'+t(292,240,'werker',{b:1})+t(292,257,'met harnas en lijn',{fs:12})
  +'<circle cx="318" cy="60" r="12" fill="'+YE+'" stroke="'+INK+'" stroke-width="2"/><path d="M318 73V98M300 84H336M318 98L307 118M318 98L329 118" stroke="'+TEAL+'" stroke-width="6" stroke-linecap="round"/>'+t(340,50,'mangatwacht',{a:'start',b:1,c:TEAL})+t(340,68,'houdt contact, slaat alarm,',{a:'start',fs:12})+t(340,84,'gaat nooit naar binnen',{a:'start',fs:12,b:1,c:RED})
  +'<path d="M360 200H400M420 200H470" stroke="'+MU+'" stroke-width="12"/><rect x="400" y="180" width="7" height="40" fill="'+INK+'"/><rect x="411" y="180" width="7" height="40" fill="'+INK+'"/><rect x="406" y="176" width="6" height="48" fill="'+RED+'"/>'+t(374,244,'steekflens in de leiding',{fs:13,b:1,a:'start'})
  +'<rect x="540" y="82" width="22" height="38" rx="6" fill="#8b4a2b"/><rect x="568" y="82" width="22" height="38" rx="6" fill="#fff" stroke="'+INK+'"/>'+t(565,72,'gasflessen buiten',{fs:13,b:1})
  +t(374,274,'meten: zuurstof 19–21%, minder dan 10% LEL,',{fs:12,a:'start'})+t(374,290,'giftige stoffen onder de grenswaarde',{fs:12,a:'start'})
  +t(20,40,'takel en',{a:'start',fs:12})+t(20,56,'reddingsmiddelen',{a:'start',fs:12})+t(20,72,'staan klaar',{a:'start',fs:12}));

 // GHS
 const D=(cx,cy,sym)=>'<path d="M'+cx+' '+(cy-46)+'L'+(cx+46)+' '+cy+'L'+cx+' '+(cy+46)+'L'+(cx-46)+' '+cy+'z" fill="#fff" stroke="#d8232a" stroke-width="6" stroke-linejoin="round"/><g transform="translate('+cx+' '+cy+')" fill="#111" stroke="none">'+sym+'</g>';
 const flame='<path d="M0-22C4-12 14-8 13 6C12 14 6 17 0 17C-7 17-13 13-13 5C-13-1-9-4-8-10C-5-7-4-5-4-2C1-7 2-14 0-22z"/>';
 const S={bom:'<circle cx="-4" cy="8" r="11"/><path d="M4-2L10-8" stroke="#111" stroke-width="3"/><path d="M14-22l2 7 7-3-4 6 7 3-7 2 3 7-6-4-3 6-1-7-7 1 5-5-5-5 7 0z"/>',
  vlam:flame+'<rect x="-15" y="20" width="30" height="3.5"/>',
  ox:'<g transform="translate(0 -7) scale(.72)">'+flame+'</g><circle cx="0" cy="14" r="9" fill="none" stroke="#111" stroke-width="4"/>',
  fles:'<g transform="rotate(52)"><rect x="-6" y="-14" width="12" height="36" rx="5"/><rect x="-2.5" y="-22" width="5" height="9"/></g>',
  bijt:'<path d="M-26-14l14-6 3 5-14 6zM6-20l14 6-2 5-14-6z"/><path d="M-10-9v5M-6-7v7M8-10v5M12-8v6" stroke="#111" stroke-width="2.5"/><path d="M-27 6h22q0 6-6 6h-16zM3 4q6-5 12 0l10 2v4H3z"/><path d="M-27 16h24M3 16h24" stroke="#111" stroke-width="3"/>',
  doods:'<path d="M0-24c-10 0-15 7-15 14 0 5 3 7 4 10h4v5h14v-5h4c1-3 4-5 4-10 0-7-5-14-15-14z"/><circle cx="-6" cy="-9" r="4" fill="#fff"/><circle cx="6" cy="-9" r="4" fill="#fff"/><path d="M-18 8L18 24M18 8L-18 24" stroke="#111" stroke-width="5" stroke-linecap="round"/>',
  uit:'<path d="M-5-25h10l-2 31h-6z"/><circle cx="0" cy="16" r="5.5"/>',
  sil:'<circle cx="0" cy="-19" r="7"/><path d="M-20 24V4Q-19-8-7-10H7Q19-8 20 4V24z"/><path d="M0-7L3 3 13 0 6 7 13 14 3 11 0 21-3 11-13 14-6 7-13 0-3 3z" fill="#fff"/>',
  milieu:'<path d="M-12 14V-18M-12-4L-21-13M-12-9L-4-19M-12 2L-4-6" stroke="#111" stroke-width="3.5" stroke-linecap="round"/><path d="M-30 15H8" stroke="#111" stroke-width="3"/><path d="M0 9Q10-2 22 7L29 1V17L22 11Q10 20 0 9z"/><circle cx="7" cy="8" r="1.8" fill="#fff"/>'};
 F.ghs=svg(640,440,[['bom','Explosief',''],['vlam','Ontvlambaar',''],['ox','Oxiderend','maakt brand heftiger'],['fles','Gas onder druk',''],['bijt','Bijtend',''],['doods','Acuut giftig',''],['uit','Schadelijk, irriterend',''],['sil','Ernstig gezondheidsgevaar','bijv. kankerverwekkend'],['milieu','Gevaarlijk voor milieu','']].map((r,i)=>{const cx=110+(i%3)*210,cy=56+Math.floor(i/3)*146;return D(cx,cy,S[r[0]])+t(cx,cy+66,r[1],{b:1,fs:14})+(r[2]?t(cx,cy+82,r[2],{fs:12,c:MU}):'')}).join(''));

 // vijf veiligheidsregels
 F.vijfregels=svg(640,170,[['Vrij-','schakelen'],['Beveiligen tegen','herinschakelen'],['Spanningsloos?','meten'],['Aarden en','kortsluiten'],['Naastgelegen','delen afschermen']].map((r,i)=>{const cx=66+i*127;return (i<4?'<path d="M'+(cx+34)+' 52H'+(cx+90)+'" stroke="'+MU+'" stroke-width="3" marker-end="url(#p)"/>':'')+'<circle cx="'+cx+'" cy="52" r="30" fill="'+(i===2?OR:TEAL)+'"/>'+t(cx,62,i+1,{fs:28,b:1,c:'#fff'})+t(cx,108,r[0],{fs:13,b:1})+t(cx,125,r[1],{fs:13,b:1})}).join('')+t(320,156,'Meten heeft pas zin als niemand meer kan inschakelen.',{fs:13,c:MU}));

 // branddriehoek
 F.branddriehoek=svg(640,280,'<path d="M320 24L470 244H170z" fill="#fff3e4" stroke="'+OR+'" stroke-width="12" stroke-linejoin="round"/><g transform="translate(320 178) scale(2.6)" fill="'+OR+'">'+flame+'</g>'
  +t(226,118,'Zuurstof',{b:1,fs:18,a:'end'})+t(226,140,'afsluiten of verdringen',{fs:13,a:'end',c:MU})+t(414,118,'Ontstekingsbron',{b:1,fs:18,a:'start'})+t(414,140,'wegnemen of afkoelen',{fs:13,a:'start',c:MU})+t(320,270,'Brandbare stof: weghalen of toevoer sluiten',{b:1,fs:15}));

 // explosiegebied
 F.explosie=svg(640,190,'<rect x="40" y="60" width="150" height="56" fill="#dfe9f5"/><rect x="190" y="60" width="240" height="56" fill="#e06a3a"/><rect x="430" y="60" width="170" height="56" fill="#efe3b5"/>'
  +t(115,94,'te arm',{b:1})+t(310,94,'explosiegebied',{b:1,fs:17,c:'#fff'})+t(515,94,'te rijk',{b:1})+'<path d="M190 46V130M430 46V130" stroke="'+INK+'" stroke-width="3"/>'+t(190,38,'LEL',{b:1})+t(430,38,'UEL',{b:1})
  +'<path d="M55 50V126" stroke="'+GR+'" stroke-width="3" stroke-dasharray="5 4"/>'+t(55,38,'10% LEL',{fs:12,c:GR,b:1})
  +'<path d="M560 140H80" stroke="'+BL+'" stroke-width="3" marker-end="url(#p)"/>'+t(320,160,'ventileren: de concentratie zakt en gaat door het explosiegebied',{fs:13,c:BL,b:1})+t(600,182,'concentratie damp in lucht →',{a:'end',fs:12,c:MU}));
 return F;
})();
