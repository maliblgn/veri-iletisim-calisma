// One technical drawing per question. Drawings use the worked example's numbers,
// never the question's own, so they teach the method without giving the answer away.
window.SEKILLER=(()=>{
const W=400, r=n=>Math.round(n*10)/10;
const T=(x,y,s,c='',a='middle')=>`<text x="${r(x)}" y="${r(y)}" class="${c}" text-anchor="${a}">${String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
const N=(x,y,s,c='',a='middle')=>T(x,y,s,'n '+c,a);
const L=(x1,y1,x2,y2,c='')=>`<path class="${c}" d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}"/>`;
const P=(d,c='')=>`<path class="${c}" d="${d}"/>`;
const R=(x,y,w,h,c='')=>`<rect class="${c}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"/>`;
const C=(x,y,q,c='')=>`<circle class="${c}" cx="${r(x)}" cy="${r(y)}" r="${q}"/>`;
const A=(x1,y1,x2,y2,c='')=>{const t=Math.atan2(y2-y1,x2-x1),k=7,p=a=>`${r(x2-k*Math.cos(t+a))} ${r(y2-k*Math.sin(t+a))}`;return L(x1,y1,x2,y2,c)+P(`M${p(.45)}L${r(x2)} ${r(y2)}L${p(-.45)}`,c)};
const X=(x,y,k=6)=>P(`M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}`,'red');
const sine=(x,y,w,h,n,c='',ph=0)=>{let d='';for(let i=0;i<=w;i+=2)d+=(i?'L':'M')+r(x+i)+' '+r(y-h*Math.sin(i/w*n*2*Math.PI+ph));return P(d,c)};
const S=(h,b,alt)=>`<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${alt}">${b}</svg>`;
const box=(x,y,s,c='')=>{const w=Math.max(34,s.length*8.4+16);return R(x-w/2,y-15,w,30,'paper '+c)+T(x,y+5,s,c&&'t'+c)};
const wid=s=>Math.max(34,s.length*8.4+16);

// nodes on a line; l = link labels, hi = highlighted link indexes
const chain=(n,l,hi=[],under=[],alt='')=>{
  const a=wid(n[0])/2+2,b=W-wid(n[n.length-1])/2-2,xs=n.map((_,i)=>a+(b-a)*i/(n.length-1));let o='';
  l.forEach((t,i)=>{const x1=xs[i]+wid(n[i])/2,x2=xs[i+1]-wid(n[i+1])/2;o+=L(x1,40,x2,40,hi.includes(i)?'blue thick':'')+T((x1+x2)/2,28,t,hi.includes(i)?'tblue':'')+(under[i]?N((x1+x2)/2,60,under[i]):'')});
  n.forEach((t,i)=>o+=box(xs[i],40,t));return S(70,o,alt)};

// time chart: rows [label, [[start,length,text,class]...]]
const gantt=(rows,max,ticks,unit,alt)=>{const x0=70,k=(W-x0-14)/max;let o='',H=rows.length*36+8;
  ticks.forEach(t=>o+=L(x0+t*k,4,x0+t*k,H,'faint')+T(x0+t*k,H+17,t,'small'));
  o+=T(0,H+17,unit,'small','start');
  rows.forEach(([lab,bars],i)=>{const y=8+i*36;o+=N(0,y+18,lab,'','start');bars.forEach(([s,n,t,c=''])=>o+=R(x0+s*k,y,n*k,26,c||'paper')+(t?T(x0+(s+n/2)*k,y+18,t,c.includes('solid')?'inv':''):''))});
  return S(H+24,o,alt)};

// proportional strip: segments [size,text,class]; cap = [from,to,text] brackets underneath
const tape=(seg,caps,alt,h=36)=>{const sum=seg.reduce((a,s)=>a+s[0],0),k=(W-4)/sum;let x=2,o='';
  seg.forEach(([n,t,c=''])=>{o+=R(x,8,n*k,h,c||'paper')+(t?T(x+n*k/2,8+h/2+5,t,c.includes('solid')?'inv':''):'');x+=n*k});
  (caps||[]).forEach(([a,b,t])=>{const p=2+a*k,q=2+b*k,y=h+16;o+=P(`M${r(p+1)} ${y}V${y+6}H${r(q-1)}V${y}`,'')+N(Math.min(Math.max((p+q)/2,t.length*3.6),W-t.length*3.6),y+23,t)});
  return S(h+(caps&&caps.length?46:16),o,alt)};

// rows of cells: [label, chars, {hi:[..],c,off,dash:[..],br:[from,to,text],bare}]
const bits=(rows,alt,lab=84)=>{const mx=Math.max(...rows.map(([,s,q={}])=>s.length+(q.off||0))),cw=Math.min(36,(W-lab-4)/mx);let y=4,o='';
  rows.forEach(([t,s,q={}])=>{o+=N(0,y+20,t,'','start');[...s].forEach((ch,i)=>{const h=(q.hi||[]).includes(i),x=lab+(i+(q.off||0))*cw;
      if(!q.bare)o+=R(x,y,cw,30,h?(q.c||'blue')+' tint':(q.dash||[]).includes(i)?'dash':'paper');o+=T(x+cw/2,y+20,ch,h?'t'+(q.c||'blue'):q.bare?'small':'')});
    y+=q.bare?26:36;
    if(q.br){const [a,b,m]=q.br,p=lab+a*cw,z=lab+(b+1)*cw;o+=P(`M${r(p+1)} ${y-2}v6H${r(z-1)}v-6`)+N((p+z)/2,y+20,m);y+=30}});
  return S(y,o,alt)};

// sender/receiver ladder: [dir, text, {lost,note,c}] ; ['wait', text]
const seq=(ev,alt)=>{const a=66,b=W-66;let y=36,o=T(a,14,'Gönderici')+T(b,14,'Alıcı');const top=y-12;let g='';
  ev.forEach(([d,t,q={}])=>{if(d==='wait'){g+=P(`M${a-10} ${y-8}V${y+20}`,'red thick')+N(a+10,y+12,t,'tred','start');y+=34;return}
    const [p,z]=d==='>'?[a,b]:[b,a],e=q.lost?p+(z-p)*.55:z,ye=q.lost?y+12:y+22;
    g+=q.lost?L(p,y,e,ye,'red')+X(e,ye):A(p,y,z,ye,d==='>'?'blue':'');g+=`<g class="halo">${T((p+z)/2-(q.lost?(z-p)*.22:0),y+(q.lost?-4:1),t,d==='>'?'tblue':'')}</g>`;
    if(q.note)g+=N(q.lost?W/2+(d==='>'?64:-64):W/2,y+(q.lost?28:32),q.note,q.lost?'tred':'');y+=q.note&&!q.lost?60:42});
  return S(y+4,o+L(a,top,a,y,'faint')+L(b,top,b,y,'faint')+g,alt)};

const table=(h,rows,hi,alt)=>{const n=h.length,cw=W/n;let o=h.map((t,i)=>N(i*cw+8,16,t,'','start')).join('')+L(0,26,W,26);
  rows.forEach((q,i)=>{const y=26+i*32;if(i===hi)o+=R(0,y,W,32,'fillblue');o+=q.map((t,j)=>T(j*cw+8,y+21,t,i===hi?'tblue':'','start')).join('')+L(0,y+32,W,y+32,'faint')});
  return S(30+rows.length*32,o,alt)};

const duplex=(l,q,up,dn,wu=1,wd=1,alt='')=>S(84,box(wid(l)/2+1,42,l)+box(W-wid(q)/2-1,42,q)+`<g style="stroke-width:${wu*1.5}">${A(wid(l)+10,30,W-wid(q)-10,30,'blue keep')}</g><g style="stroke-width:${wd*1.5}">${A(W-wid(q)-10,56,wid(l)+10,56,'keep')}</g>`+T(W/2,18,up,'tblue')+T(W/2,78,dn),alt);

const fan=(ins,mid,out,hi,note,alt)=>{let o='';ins.forEach((t,i)=>{const y=20+i*38;o+=L(wid(t),y,200-wid(mid)/2,58,i===hi?'blue thick':'')+box(wid(t)/2+1,y,t)});
  return S(note?138:118,o+L(200+wid(mid)/2,58,W-wid(out),58,'thick')+box(200,58,mid)+box(W-wid(out)/2-1,58,out)+(note?N(W/2,132,note):''),alt)};

// two valid code words, d steps apart
const dist=(d,near,far,ln,rn,alt)=>{const x=i=>26+i*(W-52)/d;let o=L(x(0),40,x(d),40);
  for(let i=1;i<d;i++)o+=C(x(i),40,6,i<=near?'fblue':i>=d-far?'fink':'paper');
  o+=R(x(0)-10,30,20,20,'fblue')+R(x(d)-10,30,20,20,'fink')+T(2,18,'geçerli','','start')+T(W-2,18,'geçerli','','end');
  if(near)o+=P(`M${r(x(1)-7)} 58v6H${r(x(near)+7)}v-6`,'blue')+N((x(1)+x(near))/2,82,ln,'tblue');
  if(far)o+=P(`M${r(x(d-far)-7)} 58v6H${r(x(d-1)+7)}v-6`)+N((x(d-far)+x(d-1))/2,82,rn);
  return S(90,o,alt)};

const F={};
/* ---------- 7: media ---------- */
F['7-1']=chain(['Gönderici','Alıcı'],['sinyal'],[0],['fiziksel yol'],'Gönderici ile alıcı arasındaki fiziksel yol');
F['7-2']=S(112,L(0,24,180,24)+L(0,64,180,64)+P('M0 44L30 26L68 62L106 26L144 62L180 28','blue draw')+N(0,96,'Kılavuzlu: içeride kalır','','start')
  +L(236,64,236,30)+P('M228 30h16')+[18,34,50,66].map(q=>P(`M${236+q*.77} ${36-q*.5}A${q} ${q} 0 0 1 ${236+q*.77} ${36+q*.5}`,'blue')).join('')+N(222,96,'Kılavuzsuz: yayılır','','start'),'Kılavuzlu ve kılavuzsuz ortam');
F['7-3']=S(120,sine(0,52,250,16,4)+sine(0,52,250,16,4,'blue',Math.PI)+[94,157,220].map(x=>A(x,4,x,28,'red')).join('')+T(0,18,'parazit','tred','start')+P('M262 22V82L322 52Z','paper')+T(282,57,'−')+L(322,52,352,52)+T(376,57,'A−B')+N(0,108,'Büküm paraziti iki tele eşit dağıtır, fark onu siler.','','start'),'Bükümlü çift ve fark alıcısı');
F['7-4']=S(150,P('M40 50H190V32H350','blue')+P('M40 104H190V86H350')+L(190,10,190,124,'dash')+T(190,144,'parazit +1 V','tred')+T(34,55,'A','tblue','end')+T(34,109,'B','','end')
  +A(80,77,80,54)+A(80,77,80,100)+T(90,82,'3 V','','start')+A(290,59,290,36)+A(290,59,290,82)+T(300,64,'3 V','','start')+N(128,42,'5 V')+N(128,120,'2 V')+N(228,24,'6 V')+N(228,104,'3 V'),'İki tel de 1 V yükselir, aradaki fark 3 V kalır');
F['7-5']=S(128,sine(84,26,312,18,6,'blue draw')+N(0,31,'MHz','tblue','start')+[1,0,1,1,0,0,1,0,1,1].map((b,i)=>R(84+i*31.2,66,31.2,28,'paper')+T(99.6+i*31.2,85,b)).join('')+N(0,85,'Mbit/s','','start')+N(84,118,'çevrim sayısı ile bit sayısı ayrı şeylerdir','','start'),'Üstte dalga çevrimleri, altta bitler');
F['7-6']=S(170,C(85,85,78,'paper')+C(85,85,62,'dash')+C(85,85,56,'paper')+C(85,85,16,'fblue')
  +[[85,85,24,'merkez iletken'],[110,60,62,'yalıtkan'],[128,126,108,'metal örgü'],[148,130,148,'plastik kılıf']].map(([x,y,ty,t])=>P(`M${x} ${y}L200 ${ty}H214`)+N(220,ty+5,t,'','start')).join(''),'Koaksiyel kablonun kesiti: merkez iletken, yalıtkan, metal örgü, kılıf');
F['7-7']=S(110,R(0,30,196,30,'paper')+R(196,22,204,46,'paper')+T(98,50,'100 Ω')+T(298,50,'120 Ω')+A(20,14,180,14,'blue')+T(280,14,'uyumsuz ek yeri')+A(186,78,40,78,'red')+T(112,100,'bir kısmı geri yansır','tred'),'Farklı empedanslı iki hattın ek yerinde yansıma');
F['7-8']=S(140,R(60,8,270,96,'paper')+R(60,22,270,68,'faintfill')+R(60,38,270,36,'white')+P('M60 58L92 40L148 72L204 40L260 72L316 40L330 48','blue draw')
  +N(338,18,'koruma','','start')+N(338,36,'optik kılıf','','start')+N(338,61,'çekirdek','tblue','start')+T(0,61,'büyük','','start')+T(0,36,'küçük','','start')+N(0,128,'Soldaki yazılar kırılma indisini gösterir.','','start'),'Fiberin boyuna kesiti: çekirdek içinde yansıyarak ilerleyen ışık');
F['7-9']=(()=>{const y=80,ray=(x,d,t,f)=>{const a=d*Math.PI/180,s=62;return L(x,y-64,x,y+56,'dash')+L(x-s*Math.sin(a),y+s*Math.cos(a),x,y,'blue')+f(x)+T(x,156,d+'°')+N(x,176,t)};
  return S(182,R(0,y,W,60,'faintfill')+L(0,y,W,y)+N(0,14,'küçük indis','','start')+ray(66,30,'geçer',x=>A(x,y,x+44,y-42,'blue'))+ray(200,50,'sınırda gider',x=>A(x,y,x+62,y,'blue thick'))+ray(334,70,'geri yansır',x=>A(x,y,x+58,y+21,'blue')),'Kritik açı 50 derece iken 30, 50 ve 70 derecelik ışınlar')})();
F['7-10']=S(130,L(0,84,150,84,'faint')+P('M10 84H50V20H76V84H140')+A(166,56,226,56)+L(246,84,396,84,'faint')+P('M246 84C290 84 296 46 320 46S352 84 396 84','blue draw')+N(63,106,'giren darbe')+N(320,106,'çıkan darbe','tblue')+N(196,46,'fiber'),'Dar darbe fiber çıkışında genişler');
F['7-11']=tape([[4,'fiber 4 dB','fillblue'],[.6,'']],[[0,4,'10 km × 0,4'],[4,4.6,'3 × 0,2 = 0,6']],'Fiber kaybı ile bağlantı kayıpları uç uca eklenir');
F['7-12']=tape(Array(15).fill([1,'']).map((c,i)=>i?c:[1,'','fillblue']),[[0,1,'200 m'],[1,15,'toplam 3000 m']],'3000 metre, her biri 200 metre olan 15 parçaya bölünür');
F['7-13']=duplex('A','B','λ₁','λ₂',1,1,'Aynı fiberde iki dalga boyu iki yönde ilerler');
F['7-14']=S(130,R(90,0,220,12,'faintfill')+T(330,14,'duvar','','start')+A(50,96,348,96,'blue')+L(50,88,200,14)+A(200,14,346,84)+box(30,96,'A')+box(372,96,'B')+T(200,116,'kısa yol','tblue')+T(200,56,'uzun yol'),'Doğrudan ve duvardan yansıyan iki yol');
F['7-15']=S(124,[['kızılötesi',26,'oda içi'],['bakır',70,'100 m'],['fiber',250,'kilometreler']].map(([t,w,m],i)=>N(0,22+i*38,t,'','start')+R(96,4+i*38,w,26,i===2?'fillblue':'paper')+(i===2?P(`M346 8L352 ${17+i*38}`,'hide'):'')+T(96+w+8,22+i*38,i===2?'':m,'','start')+(i===2?T(221,98,m,'tblue'):'')).join(''),'Ortamların ulaşabildiği mesafeler, ölçeksiz');
/* ---------- 8: switching ---------- */
F['8-1']=(()=>{const pt=(cx,i)=>[cx+62*Math.cos(i*Math.PI/3),70+56*Math.sin(i*Math.PI/3)];let o='';
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)o+=L(...pt(90,i),...pt(90,j));for(let i=0;i<6;i++)o+=C(...pt(90,i),7,'paper')+L(...pt(310,i),310,70,'blue')+C(...pt(310,i),7,'paper');
  return S(166,o+R(296,56,28,28,'fblue')+N(90,160,'doğrudan: 15 kablo')+N(310,160,'ara düğümle: 6 kablo','tblue'),'Altı cihaz: 15 doğrudan kablo ya da ara düğüme 6 kablo')})();
F['8-2']=tape([[1,'kur'],[3,'aktar','fillblue'],[1,'bırak']],[[0,5,'tek görüşme']],'Kurma, aktarma, bırakma');
F['8-3']=tape([...Array(6).fill([300,'300','fillblue']),[200,'','dash']],[[0,1800,'6 devre'],[1800,2000,'200 artar']],'2000 kbit/s hatta 300 kbit/s büyüklüğünde altı devre');
F['8-4']=gantt([['veri',[[0,3,'','fillblue'],[8,3,'','fillblue']]],['ayrılan',[[0,11,'pay hep dolu sayılır']]]],11,[],'','Veri aralıklı gelir, ayrılan pay kesintisiz tutulur');
F['8-5']=gantt([['hat',[[0,1,'2000 bit','fillblue'],[1,1,'2000 bit','fillblue']]]],2,[0,1,2],'ms','4000 bit, 2 Mbit/s hatta 2 ms sürer');
F['8-6']=gantt([['A–S1',[[0,5,'5','fillblue']]],['S1–S2',[[5,5,'5','fillblue']]],['S2–B',[[10,5,'5','fillblue']]]],15,[0,5,10,15],'ms','Üç bağlantıda art arda iletim');
F['8-7']=tape([[4,'4','fillblue'],[2,'2'],[5,'5','dash'],[4,'4','fillblue'],[2,'2']],[[0,4,'iletim'],[4,6,'yayılma'],[6,11,'kuyruk'],[11,15,'iletim'],[15,17,'yayılma']],'İletim 4, yayılma 2, kuyruk 5, iletim 4, yayılma 2');
F['8-8']=table(['Hedef','Çıkış portu'],[['A','1'],['C','2'],['D','4']],1,'Hedef adresten çıkış portuna giden tablo; C hedefi seçili');
F['8-9']=bits([['giden','1234'],['gelebilir','1234'],['gelebilir','2143',{hi:[0,1,2,3]}]],'Aynı paketler sıralı da sırasız da gelebilir');
F['8-10']=S(120,T(0,20,'giriş','','start')+T(W,20,'çıkış','','end')+R(130,34,140,56,'paper')+T(200,58,'port 2, 7')+T(200,80,'port 4, 31','tblue')+L(130,62,270,62,'faint')+R(34,46,34,30,'paper')+T(51,66,'7')+A(74,61,126,61)+A(274,61,326,61,'blue')+R(332,46,34,30,'blue tint')+T(349,66,'31','tblue')+N(200,112,'etiket her anahtarda yenilenir'),'7 etiketli paket port 4ten 31 etiketiyle çıkar');
F['8-11']=S(124,L(20,62,130,28,'blue thick')+L(130,28,270,28,'blue thick')+L(270,28,380,62,'blue thick')+L(20,62,130,98,'faint')+L(130,98,270,98,'faint')+L(270,98,380,62,'faint')+L(130,28,270,98,'faint')+box(18,62,'A')+box(130,28,'S1')+box(270,28,'S2')+box(130,98,'S3')+box(270,98,'S4')+box(382,62,'B'),'Bütün paketler A, S1, S2, B yolunu izler');
F['8-12']=gantt([['çıkış',[[0,5,'1'],[5,5,'2'],[10,5,'3'],[15,5,'4'],[20,5,'biz','fillblue']]]],25,[0,5,10,15,20,25],'ms','Dört paket önce gider, bizimki 20. milisaniyede başlar');
F['8-13']=gantt([0,1,2].map(l=>['hat '+(l+1),[0,1,2].map(p=>[l*6+p*5,5,String(p+1),p?'paper':'fillblue'])]),28,[0,18,23,28],'ms','Üç paket üç hatta örtüşerek ilerler, 5 ms arayla varır');
F['8-14']=tape([[1,'başlık','fillblue'],[3.4,'yük']],[[0,1,'nereye'],[1,4.4,'ne taşınıyor']],'Paket: başlık ve yük');
F['8-15']=gantt([['devre A',[[0,2,'A','fillblue'],[2,3,'boş','dash'],[5,2,'A','fillblue'],[7,3,'boş','dash']]],['paket',[[0,2,'A','fillblue'],[2,3,'B'],[5,2,'A','fillblue'],[7,3,'B']]]],10,[],'','Devrede boş kalan aralıkları pakette başkası kullanır');
/* ---------- 9: access ---------- */
F['9-1']=chain(['Ev','Sağlayıcı','İnternet'],['ilk bölüm',''],[0],['','omurga'],'Ev ile sağlayıcı arasındaki ilk bölüm vurgulu');
F['9-2']=S(84,T(0,46,'1011','','start')+box(88,42,'modem')+sine(122,42,156,14,5,'blue draw')+box(312,42,'modem')+T(W,46,'1011','','end')+N(88,78,'bindir')+N(312,78,'indir'),'Bitler modemde dalgaya bindirilir, karşıda geri çıkarılır');
F['9-3']=duplex('Sen','Sunucu','yukarı yön','aşağı yön',1,1,'Kullanıcıdan sunucuya yukarı, sunucudan kullanıcıya aşağı');
F['9-4']=tape([[1,'ses'],[6,'telin taşıyabildiği diğer frekanslar','fillblue']],[[0,1,'4 kHz']],'Ses bandı bakır telin frekanslarının küçük bir bölümü, ölçeksiz');
F['9-5']=S(120,T(0,64,'hat','','start')+L(30,60,120,60,'thick')+box(160,60,'ayırıcı')+P('M200 54L250 26H302')+P('M200 66L250 94H306','blue')+box(340,26,'telefon')+box(336,94,'modem')+N(246,16,'düşük')+N(246,114,'yüksek','tblue'),'Ayırıcı düşük frekansı telefona, yükseği modeme verir');
F['9-6']=fan(['ev 1','ev 2','ev 3'],'DSLAM','sağlayıcı',-1,'','Üç evin hattı DSLAMda toplanır');
F['9-7']=S(136,[5,3,1].map((b,i)=>{let o='';for(let j=0;j<b;j++)o+=R(40+i*84,90-j*18-14,44,14,'fillblue');return o+T(62+i*84,110,'ton '+(i+1),'small')}).join('')+L(20,92,270,92)+T(290,60,'5 + 3 + 1','','start')+T(290,82,'= 9 bit','tblue','start')+N(20,132,'Her kutu bir sembolde taşınan 1 bit.','','start'),'Üç ton 5, 3 ve 1 bit taşır');
F['9-8']=duplex('Sen','Sunucu','yukarı 2 Mbit/s','aşağı 16 Mbit/s',1,3.4,'İnce yukarı yön, kalın aşağı yön');
F['9-9']=S(98,Array.from({length:50},(_,i)=>L(4+i*8,62,4+i*8,i<5?44:16,i<5?'faint':'blue')).join('')+L(0,62,W,62)+N(0,86,'ses, boş','','start')+N(W,86,'tonlar yan yana, 4,3125 kHz arayla','tblue','end'),'Frekans ızgarası; en alttaki konumlar veri taşımaz');
F['9-10']=fan(['CM','CM','CM'],'CMTS','İnternet',-1,'evler solda, sağlayıcı ortada','Kablo modemler CMTSye bağlanır');
F['9-11']=tape(Array(5).fill([1,'40']).map((s,i)=>i?s:[1,'40','fillblue']),[[0,5,'200 Mbit/s ortak hat']],'200 Mbit/s beş kullanıcıya bölünür');
F['9-12']=tape([...Array(12).fill([8,'8','fillblue']),[4,'','dash']],[[0,96,'12 kanal, 96 MHz'],[96,100,'4 artar']],'100 MHzde 8 MHzlik 12 kanal');
F['9-13']=S(156,L(20,78,180,78,'faint')+L(100,4,100,152,'faint')+[0,1,2,3].map(i=>[0,1,2,3].map(j=>C(43+i*38,21+j*38,6,i===3&&j===0?'fblue':'paper')).join('')).join('')+P('M163 21H214','blue')+T(220,26,'1011','tblue','start')+N(220,64,'16 nokta = 2⁴','','start')+N(220,86,'Her nokta 4 bit taşır.','','start'),'16-QAM takımyıldızı, bir nokta dört bit');
F['9-14']=gantt([['CM 1',[[0,2,'','fillblue'],[8,2,'','fillblue']]],['CM 2',[[2,3,'','fillblue']]],['CM 3',[[5,3,'','fillblue']]]],10,[],'','Modemler sırayla gönderir, aralıklar çakışmaz');
F['9-15']=chain(['Ev','DSLAM','Ağ','Sunucu'],['senin','ortak','ortak'],[0],[],'Yalnız ev ile DSLAM arası ayrılmıştır');
/* ---------- 10: errors ---------- */
F['10-1']=bits([['giden','11001'],['gelen','10011',{hi:[1,3],c:'red'}]],'İkinci ve dördüncü bit farklı');
F['10-2']=bits([['konum','123456789',{bare:1}],['giden','000000000'],['gelen','001100001',{hi:[2,3,8],c:'red',br:[2,8,'7 bit']}]],'Üçüncü bitten dokuzuncuya burst uzunluğu 7');
F['10-3']=tape([[3,'veri'],[1,'kontrol','fillblue']],[[0,3,'aynen gider'],[3,4,'veriden hesaplanır']],'Verinin sonuna eklenen kontrol bilgisi');
F['10-4']=bits([['iki 1','10010',{hi:[4]}],['bir 1','01001',{hi:[4]}]],'Çift sayıda 1 varsa parite 0, tek sayıda ise 1');
F['10-5']=bits([['giden','11000'],['gelen','10100',{hi:[1,2],c:'red'}]],'İki bit değişti, 1 sayısı yine iki');
F['10-6']=bits([['','1001'],['','0101'],['XOR','1100',{hi:[0,1]}]],'1001 XOR 0101 = 1100');
F['10-7']=bits([['','11010'],['','01111'],['XOR','10101',{hi:[0,2,4]}]],'Üç konum farklı');
F['10-8']=dist(6,5,0,'1–5 hata: geçersiz, yakalanır','','Uzaklığı 6 olan iki geçerli sözcük; aradaki 5 nokta geçersiz');
F['10-9']=dist(7,3,3,'sola yakın: 3','sağa yakın: 3','Uzaklığı 7 olan iki geçerli sözcük; her birine üç nokta yakın');
F['10-10']=bits([['üreteç','10011'],['veri','1010110000',{hi:[6,7,8,9],br:[6,9,'4 sıfır']}]],'5 bitlik üreteç için veriye 4 sıfır eklenir');
F['10-11']=bits([['veri 000','1001000'],['üreteç','1011'],['XOR','0010000',{hi:[2]}],['üreteç','1011',{off:2}],['XOR','0000110',{hi:[4,5,6],br:[4,6,'kalan']}]],'1001000 dizisinin 1011 ile bölünmesi');
F['10-12']=table(['Kalan','Alıcı ne der'],[['sıfır değil','hata var'],['sıfır','hata görmedim']],-1,'Kalan ve anlamı');
F['10-13']=bits([['konum','1234567',{bare:1}],['görev','pp?p???',{hi:[0,1,3]}]],'1, 2 ve 4. konumlar parite');
F['10-14']=bits([['ağırlık','421',{bare:1}],['s4 s2 s1','101',{hi:[0,2],br:[0,2,'4 + 1 = 5']}]],'Sendrom 101, beşinci konum');
F['10-15']=bits([['',  '1001',{off:1}],['','1011',{off:1}],['toplam','10100',{hi:[0],c:'red'}],['taşan +1','0101',{off:1}],['tersi','1010',{off:1,hi:[0,1,2,3]}]],'1001 ile 1011 toplanır, taşan eklenir, ters çevrilir');
/* ---------- 11: framing and ARQ ---------- */
F['11-1']=tape([[.5,'F','solid'],[2,'mesaj 1'],[.5,'F','solid'],[2.6,'mesaj 2'],[.5,'F','solid']],[[0,3,'çerçeve']],'Sınır işaretleri iki mesajı ayırır');
F['11-2']=bits([['veri','AEF'],['hat','AEEEF',{hi:[1,3]}]],'E ve Fnin önüne birer E eklenir');
F['11-3']=bits([['veri','1111110'],['hat','11111010',{hi:[5],br:[0,4,'beş tane 1']}]],'Beş tane 1den sonra 0 eklenir');
F['11-4']=seq([['>','çerçeve 0',{lost:1,note:'bozuldu, atıldı'}],['wait','süre doldu'],['>','çerçeve 0'],['<','ACK']],'Bozulan çerçeve süre dolunca yeniden gönderilir');
F['11-5']=S(112,A(10,48,120,48,'blue thick')+T(62,34,'10 / s','tblue')+R(130,18,140,60,'paper')+[0,1,2].map(i=>R(238-i*32,26,26,44,'fillblue')).join('')+A(280,48,390,48)+T(338,34,'7 / s')+N(200,102,'tampon saniyede 3 çerçeve dolar'),'Saniyede 10 giren, 7 çıkan tampon');
F['11-6']=bits([['ACK 3','   ↓',{bare:1}],['numara','012345',{hi:[0,1,2],dash:[4,5],br:[0,2,'alındı']}]],'0, 1, 2 alındı; 3 bekleniyor');
F['11-7']=seq([['>','0',{note:'teslim edildi'}],['<','ACK 1',{lost:1,note:'kayıp'}],['wait','süre doldu'],['>','0',{note:'kopya: teslim etme'}],['<','ACK 1']],'Onay kaybolur, kopya gelir, onay yinelenir');
F['11-8']=seq([['>','0',{lost:1,note:'kayıp'}],['wait','süre doldu'],['>','0'],['<','ACK 1']],'Kaybolan çerçeve aynı numarayla tekrar gider');
F['11-9']=tape([[4,'4','fillblue'],[6,'6'],[6,'6']],[[0,4,'gönderim'],[4,10,'gidiş'],[10,16,'dönüş']],'4 ms gönderim, 6 ms gidiş, 6 ms dönüş');
F['11-10']=bits([['numara','012345',{hi:[2,3,4],dash:[5],br:[0,4,'pencere: 5 yer']}]],'0 ve 1 yolda, 2, 3, 4 gönderilebilir');
F['11-11']=bits([['gönderilen','789'],['alıcı','×––',{hi:[0,1,2],c:'red'}],['tekrar','789',{hi:[0,1,2]}]],'7 kaybolur, 8 ve 9 atılır, üçü de tekrar gider',100);
F['11-12']=bits([['gönderilen','678'],['alıcı','×78',{hi:[0],c:'red'}],['tekrar','6',{hi:[0]}]],'6 kaybolur, 7 ve 8 saklanır, yalnız 6 tekrar gider',100);
F['11-13']=bits([['tampon','567',{hi:[2],dash:[0,1]}],['onay','––✓',{bare:1}],['teslim','–––',{bare:1}]],'7 saklandı ve onaylandı, 5 ile 6 eksik');
F['11-14']=bits([['3 bit','01234567',{hi:[0,1,2,3,4,5,6],dash:[7],br:[0,6,'pencere 7']}]],'Sekiz numaradan yedisi pencerede');
F['11-15']=bits([['3 bit','01234567',{hi:[0,1,2,3],br:[0,3,'pencere 4']}]],'Sekiz numaranın yarısı pencerede');
return F})();
