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
/* ---------- builders used by lectures 1–6 ---------- */
// level graph: lev holds one level per 1/div bit
const code=(labs,lev,alt,o={})=>{const {div=1,ticks,note,c='blue',y0=o.labs===0?12:30}=o,x0=34,k=(W-x0-4)/lev.length,Y=v=>y0+30-v*24,n=lev.length/div;let s='';
  [1,0,-1].forEach(v=>s+=L(x0,Y(v),W-4,Y(v),v?'faint':'dash')+T(x0-8,Y(v)+4,v>0?'+':v<0?'−':'0','small','end'));
  for(let i=0;i<=n;i++)s+=L(x0+i*div*k,y0,x0+i*div*k,y0+60,'faint');
  [...labs].forEach((t,i)=>s+=T(x0+(i+.5)*div*k,y0-10,t));
  let d='';lev.forEach((v,i)=>d+=(i?(v!==lev[i-1]?`V${Y(v)}`:''):`M${x0} ${Y(v)}`)+`H${r(x0+(i+1)*k)}`);s+=P(d,c+' line');
  if(ticks)for(let i=0;i<=n;i++)s+=T(x0+i*div*k,y0+80,i,'small');if(note)s+=N(x0,y0+(ticks?100:82),note,'','start');
  return S(y0+(ticks?90:68)+(note?22:0),s,alt)};
// frequency axis with highlighted ranges [from,to,label,class]
const band=(rs,max,ticks,unit,alt,pts=[])=>{const x=v=>8+v/max*(W-46);return S(92,L(4,58,W-30,58)+rs.map(([a,b,t,c='fillblue'])=>R(x(a),24,x(b)-x(a),34,c)+T((x(a)+x(b))/2,16,t,c==='fillblue'?'tblue':'')).join('')+pts.map(([v,t])=>L(x(v),24,x(v),58,'blue thick')+T(x(v),16,t,'tblue')).join('')+ticks.map(t=>L(x(t),58,x(t),63)+T(x(t),80,String(t).replace('.',','),'small')).join('')+N(W,63,unit,'','end'),alt)};
// formula as labelled factors: [[value,label],...] joined by op, then result
const eq=(fs,res,alt,op='×')=>{const n=fs.length+1,cw=W/n;let o='';[...fs,res].forEach(([v,l],i)=>{const x=cw*(i+.5),b=i===n-1;o+=R(x-cw/2+13,8,cw-26,38,b?'fillblue':'paper')+T(x,32,v,b?'tblue':'')+N(x,66,l);if(i)o+=T(cw*i,32,b?'=':op)});return S(74,o,alt)};
const stack=(x,w,names,hi=[],h=26)=>names.map((t,i)=>R(x,6+i*h,w,h,hi.includes(i)?'fillblue':'paper')+T(x+w/2,24+i*h,t,hi.includes(i)?'tblue':'')).join('');
const plane=(x0,n,gap,hi,lab)=>{let o='';const c=x0+(n-1)*gap/2,m=14+(n-1)*gap/2;o+=L(x0-12,m,x0+(n-1)*gap+12,m,'faint')+L(c,2,c,26+(n-1)*gap,'faint');for(let i=0;i<n;i++)for(let j=0;j<n;j++)o+=C(x0+i*gap,14+j*gap,n>4?4:6,hi&&hi[0]===i&&hi[1]===j?'fblue':'paper');return o};
// hopping grid: channel (row) by time slot (column)
const hop=(sq,ch,jam,alt)=>{const x0=62,cw=Math.min(52,(W-x0-4)/sq.length),h=24;let o='';for(let c=1;c<=ch;c++){const y=4+(ch-c)*h;o+=N(0,y+17,'kanal '+c,c===jam?'tred':'','start');sq.forEach((s,i)=>o+=R(x0+i*cw,y,cw,h,c===jam?(s===c?'red tint':'jam'):s===c?'fillblue':'grid')+(s===c?T(x0+(i+.5)*cw,y+17,c===jam?'×':'•',c===jam?'tred':'tblue'):''))}
  return S(ch*h+28,o+N(x0,ch*h+22,'zaman →','','start')+(jam?N(x0+sq.length*cw,ch*h+22,'bozucu kanal '+jam,'tred','end'):''),alt)};
const mini=(x,d,t,c='blue')=>P(d.replace(/([ML])([\d.]+) /g,(m,a,b)=>a+r(+b+x)+' '),c)+N(x+55,92,t);
const poly=(f,w=110,st=1)=>{let d='';for(let i=0;i<=w;i+=st)d+=(i?'L':'M')+i+' '+r(42-f(i/w));return d};
/* ---------- 1: introduction ---------- */
F['1-1']=chain(['Gönderici','Alıcı'],['aynı kurallar'],[0],['biçim, sıra, zaman'],'İki uç aynı kurallara uyar');
F['1-2']=S(118,[['simplex','tek yön'],['half','sırayla'],['full','aynı anda']].map(([t,n],i)=>{const y=18+i*40;return N(0,y+5,t,'','start')+C(98,y,8,'paper')+C(286,y,8,'paper')+(i===0?A(112,y,272,y,'blue'):i===1?A(112,y-1,186,y-1,'blue')+A(272,y-1,200,y-1):A(112,y-6,272,y-6,'blue')+A(272,y+6,112,y+6))+N(306,y+5,n,'','start')}).join(''),'Üç iletişim modu: tek yön, sırayla, aynı anda');
F['1-3']=gantt([['ağ',[[0,4,'çalışıyor','fillblue'],[4,1.6,'arıza','red tint'],[5.6,4.4,'çalışıyor','fillblue']]]],10,[],'','Çalışma, arıza ve toparlanma zaman çizgisinde');
F['1-4']=S(120,[[40,40,40,40],[10,70,10,70]].map((v,g)=>v.map((n,i)=>R(16+g*204+i*40,88-n,30,n,g?'paper':'fillblue')+T(31+g*204+i*40,82-n,n,'small')).join('')+L(8+g*204,48,180+g*204,48,'red')+L(8+g*204,88,180+g*204,88)+N(94+g*204,108,g?'D: ortalama 40, oynuyor':'C: ortalama 40, sabit')).join(''),'Ortalaması aynı, değişimi farklı iki akış');
F['1-5']=tape(Array(4).fill([60,'60 Mbit','fillblue']),[[0,60,'1 s'],[60,240,'30 MB = 240 Mbit']],'240 Mbit, saniyede 60 Mbit ile dört saniyede gider');
F['1-6']=S(104,box(24,40,'A')+box(136,40,'B')+L(42,40,118,40,'blue thick')+N(80,96,'iki cihaza ayrılmış')+L(226,40,392,40,'thick')+['C','D','E'].map((t,i)=>L(246+i*62,40,246+i*62,58)+box(246+i*62,66,t)).join('')+N(309,18,'ortak hat')+N(309,100,'çok cihaz paylaşıyor'),'Point-to-point ve multipoint bağlantı');
F['1-7']=S(150,(()=>{const p=[[60,20],[180,20],[180,130],[60,130]];let o='';for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)o+=L(...p[i],...p[j],i===0?'blue':'');return o+p.map((q,i)=>box(q[0],q[1],'ABCD'[i])).join('')})()+T(232,56,'A için 3 port','tblue','start')+T(232,82,'toplam 6 kablo','','start')+N(232,106,'4 × 3 ÷ 2','','start'),'Dört cihazlı tam mesh: altı kablo, cihaz başına üç port');
F['1-8']=S(150,[0,1].map(g=>{const cx=90+g*216,cy=66;let o='';for(let i=0;i<5;i++){const a=i*1.2566-1.57,x=cx+58*Math.cos(a),y=cy+52*Math.sin(a),bad=g||i===1;o+=L(cx,cy,x,y,bad?'red dash':'blue')+C(x,y,8,bad?'red tint':'paper')}return o+R(cx-13,cy-13,26,26,g?'red tint':'fblue')+N(cx,144,g?'merkez bozuk: kimse':'bir uç bozuk: yalnız o',g?'tred':'')}).join(''),'Yıldızda uç arızası ile merkez arızasının etkisi');
F['1-9']=S(116,[0,1,2,3].map(g=>{const cx=48+g*101,cy=42,p=[0,1,2,3].map(i=>[cx+(i%3?28:-28),cy+(i<2?-26:26)]);let o='';
  if(g===0)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)o+=L(...p[i],...p[j],'blue');if(g===1)p.forEach(q=>o+=L(cx,cy,...q,'blue'));if(g===1)o+=C(cx,cy,6,'fblue');
  if(g===2)p.forEach((q,i)=>o+=L(...q,...p[(i+1)%4],'blue'));if(g===3){o+=L(cx-42,cy,cx+42,cy,'blue thick');p.forEach(q=>o+=L(...q,q[0],cy,'blue'))}
  return o+p.map(q=>C(...q,7,'paper')).join('')+N(cx,100,['mesh','yıldız','halka','bus'][g])}).join(''),'Mesh, yıldız, halka ve ortak yol');
F['1-10']=S(142,R(4,4,392,130,'paper')+R(16,34,250,88,'paper')+R(28,62,120,48,'fillblue')+T(386,24,'WAN: ülkeler','','end')+T(256,54,'MAN: şehir','','end')+T(88,91,'LAN: bina','tblue'),'LAN, MAN ve WAN iç içe kapsamlar');
F['1-11']=S(134,[[70,40,'üniversite'],[330,40,'şirket'],[200,106,'sağlayıcı']].map(([x,y,t])=>`<ellipse class="paper" cx="${x}" cy="${y}" rx="64" ry="25"/>`+T(x,y+5,t)).join('')+L(134,40,266,40,'blue thick')+L(104,62,154,88,'blue thick')+L(296,62,246,88,'blue thick')+T(200,30,'ağların ağı','tblue'),'Birbirine bağlı ayrı ağlar');
F['1-12']=fan(['1','2','3'],'kuyruk','çıkış',-1,'aynı anda üç paket, tek çıkış','Üç giriş paketi tek çıkışta sıraya girer');
F['1-13']=bits([['alan',['hdf','tür','uzn','H','I'],{bare:1}],['bayt',['05','01','02','48','49'],{hi:[2],br:[3,4,'2 bayt veri']}]],'05 01 02 48 49 mesajının alanları',60);
F['1-14']=tape([[1,'standart','fillblue'],[1.3,'bilgilendirici'],[1,'deneysel']],[[0,3.3,'hepsi numaralı RFC']],'RFC dizisi standart, bilgilendirici ve deneysel belgeler içerir');
F['1-15']=S(100,[[20,60,100,140,180,220,260,300],[20,42,118,130,196,250,258,300]].map((v,g)=>{const y=24+g*44;return N(0,y+5,g?'düzensiz':'düzenli','','start')+L(80,y,396,y,'faint')+v.map(x=>R(76+x,y-11,10,22,g?'red tint':'fillblue')).join('')}).join('')+N(80,96,'paketlerin varış anları','','start'),'Düzenli ve düzensiz paket varışları');
/* ---------- 2: models ---------- */
F['2-1']=tape([[20,'14'],[24,'20'],[24,'20'],[74,'100 bayt','fillblue']],[[0,20,'Eth'],[20,44,'IP'],[44,68,'TCP'],[68,142,'HTTP mesajı']],'100 baytlık mesajın önündeki başlıklar, ölçeksiz');
F['2-2']=S(142,stack(4,130,['uygulama','taşıma','ağ','veri bağı','fiziksel'],[1])+stack(266,130,['uygulama','taşıma','ağ','veri bağı','fiziksel'],[1])+P('M140 45H260','blue dash')+N(200,38,'eşiyle kural','tblue')+N(200,84,'komşusuyla')+N(200,102,'arayüz')+A(158,80,140,60)+A(158,92,140,110),'Katmanlar komşularıyla arayüzden, karşı uçtaki eşiyle protokolle konuşur');
F['2-3']=S(134,box(70,22,'uygulama')+box(70,104,'TCP','')+box(330,104,'TCP')+A(58,86,58,40,'blue')+A(84,40,84,86)+T(98,58,'hizmet: ne aldım','tblue','start')+T(98,78,'arayüz: nasıl çağırdım','','start')+L(92,104,308,104,'blue thick')+T(200,126,'protokol: karşıyla kural','tblue'),'Hizmet ve arayüz dikey, protokol yatay');
F['2-4']=table(['','Kaynak','Hedef'],[['istek','10.0.0.5:50000','203.0.113.9:443'],['yanıt','203.0.113.9:443','10.0.0.5:50000']],1,'Yanıtta kaynak ve hedef yer değiştirir');
F['2-5']=table(['IP','Kaynak port','Hedef port'],[['aynı','50001','443'],['aynı','50002','443'],['aynı','50003','443']],-1,'Üç bağlantı yalnız kaynak portla ayrılır');
F['2-6']=table(['EtherType','','Protocol'],[['0x0800 IPv4','','1 ICMP'],['0x0806 ARP','','6 TCP'],['0x86DD IPv6','','17 UDP']],-1,'EtherType ve IPv4 Protocol değerleri');
F['2-7']=chain(['Ben','Geçit','Hedef'],['yerel ağ','uzak ağlar'],[0],['ARP yalnız burada',''],'ARP yalnız yerel ağda, ağ geçidine kadar çalışır');
F['2-8']=table(['Adres','İlk üç sayı','Son'],[['ben','10.1.1','5'],['hedef 1','10.1.1','77'],['hedef 2','10.1.2','5']],1,'İlk üç sayı aynıysa hedef yereldir');
F['2-9']=bits([['gönderilen','KLMN',{br:[0,1,'mesaj 1']}],['1. okuma','K',{hi:[0]}],['2. okuma','LMN',{off:1,hi:[0,1,2]}],['ayır','KLMN',{br:[2,3,'mesaj 2']}]],'Baytlar farklı okunur, uygulama yeniden ayırır',92);
F['2-10']=S(194,stack(4,150,['uygulama','sunum','oturum','taşıma','ağ','veri bağı','fiziksel'],[0,1,2])+R(246,6,150,78,'fillblue')+T(321,50,'uygulama','tblue')+['taşıma','ağ','veri bağı','fiziksel'].map((t,i)=>R(246,84+i*26,150,26,'paper')+T(321,102+i*26,t)).join('')+P('M160 6L240 6M160 84L240 84','blue dash')+[0,1,2,3].map(i=>L(160,97+i*26,240,97+i*26,'faint')).join(''),'OSI üst üç katmanı TCP/IP uygulama katmanına karşılık gelir');
F['2-11']=seq([['>','SYN'],['<','SYN+ACK'],['>','ACK']],'Üçlü el sıkışma');
F['2-12']=gantt([['paket 1',[[0,60,'60 ms','fillblue']]],['paket 2',[[0,130,'130 ms','red tint']]]],140,[0,100],'ms','Son tarih 100 ms; ilk paket yetişir, ikincisi geç kalır');
F['2-13']=tape([[1,'IP'],[1,'TCP'],[2.2,'HTTP','solid']],[[0,2,'okunur'],[2,4.2,'TLS ile şifreli']],'IP ve TCP başlığı açık, HTTP şifreli');
F['2-14']=table(['Adres','Neyi gösterir','Yolda'],[['MAC','sıradaki arayüz','değişir'],['IP','hedef makine','aynı'],['port','uygulama','aynı']],-1,'MAC, IP ve portun görevi');
F['2-15']=chain(['DNS','IP','TCP','HTTP'],['','',''],[],['','',''],'Sayfa açılana kadar geçilen dört ayrı adım').replace('</svg>',T(150,16,'ping burayı sınar','tblue')+'</svg>');
/* ---------- 3: signals ---------- */
F['3-1']=S(118,[1,0,1,1].map((b,i)=>T(120+i*70,16,b)+R(94+i*70,76,52,26,b?'fblue':'paper')).join('')+P('M85 34H155V60H225V34H365','blue line')+N(0,52,'gerilim','','start')+N(0,94,'ışık','','start'),'Aynı 1011 bitleri gerilimle ve ışıkla');
F['3-2']=S(98,sine(10,46,380,28,2,'blue')+L(57.5,10,57.5,80,'dash')+L(247.5,10,247.5,80,'dash')+A(110,84,60,84)+A(195,84,245,84)+`<g class="halo">${T(152,89,'T = 4 ms')}</g>`,'Tepeden tepeye 4 ms');
F['3-3']=band([[300,3400,'3100 Hz geniş']],4000,[300,3400],'Hz','300 ile 3400 Hz arası');
F['3-4']=tape(['000','001','010','011','100','101','110','111'].map((t,i)=>[1,t,i?'':'fillblue']),[[0,1,'1 sembol'],[1,8,'8 seçenek = 3 bit']],'Sekiz sembol seçeneğinin üç bitlik etiketleri');
F['3-5']=band([[0,3,'sinyal'],[14,19,'kanal','paper']],20,[0,3,14,19],'kHz','Kanal yeterince geniş ama sinyalin frekansında değil');
F['3-6']=table(['Güç oranı','dB'],[['100','+20'],['2','yaklaşık +3'],['1','0'],['1/100','−20']],-1,'Güç oranı ve dB karşılıkları');
F['3-7']=S(100,mini(0,'M0 42L0 14L28 14L28 70L56 70L56 14L84 14L84 70L110 70','giriş','')+mini(145,'M0 42L0 30L28 30L28 54L56 54L56 30L84 30L84 54L110 54','küçülmüş')+mini(290,'M0 42L10 20L28 14L38 62L56 70L66 22L84 14L94 62L110 70','biçimi değişmiş'),'Kare dalga: küçülmüş ve biçimi değişmiş hâlleri');
F['3-8']=table(['Oran','Sıfır sayısı','dB'],[['10','1','10'],['1000','3','30'],['10 000','4','40']],-1,'Sıfır sayısı kere 10 dB verir');
F['3-9']=eq([['2','sabit'],['3 kHz','bant'],['3 bit','8 seviye']],['18','kbit/s'],'2 × 3 kHz × 3 bit = 18 kbit/s');
F['3-10']=eq([['3 kHz','bant'],['4','log₂(1 + 15)']],['12 kbit/s','kapasite'],'3 kHz × 4 = 12 kbit/s');
F['3-11']=gantt([['Nyquist',[[0,12,'12','paper']]],['Shannon',[[0,9,'9','fillblue']]],['hedef',[[0,8,'8 olur','paper']]]],13,[0,9,12],'kbit/s','Hedef küçük sınırın altında kalmalı');
F['3-12']=tape([[40,'4000 yararlı','fillblue'],[9,'700'],[7,'300','dash']],[[0,40,'goodput'],[40,56,'başlık, tekrar']],'Yalnız yararlı bitler goodput sayılır, ölçeksiz');
F['3-13']=gantt([['ilk bit',[[0,2,'yayılma','paper']]],['son bit',[[0,4,'iletim','fillblue'],[4,2,'yayılma','paper']]]],6,[0,2,4,6],'ms','İlk bit 2, son bit 6 milisaniyede varır');
F['3-14']=gantt([['1 kat hız',[[0,6,'iletim 6','fillblue'],[6,3,'yayılma 3']]],['2 kat hız',[[0,3,'3','fillblue'],[3,3,'yayılma 3']]]],9,[0,3,6,9],'ms','Hız iki katına çıkınca yalnız iletim kısalır');
F['3-15']=tape([[1.1,'işleme'],[1,'kuyruk'],[1.3,'iletim'],[1.3,'yayılma']],[[0,1.1,'karar'],[1.1,2.1,'sıra'],[2.1,3.4,'hatta koyma'],[3.4,4.7,'yolda']],'Dört gecikme türü');
/* ---------- 4: digital transmission ---------- */
F['4-1']=code('10010',[-1,1,1,-1,1],'NRZ-L: artı seviye 0, eksi seviye 1');
F['4-2']=code('0110',[1,1,-1,1,1].slice(1),'NRZ-I',{}).replace(/.*/,()=>code(['önce','0','1','1','0'],[1,1,-1,1,1],'NRZ-I: 1 çevirir, 0 korur'));
F['4-3']=code('011',[1,-1,-1,1,-1,1],'Manchester: 0 düşer, 1 yükselir, geçiş hep bit ortasında',{div:2});
F['4-4']=S(92,[0,1].map(g=>{const y=22+g*36,k=g?34.5:32;let o=N(0,y+5,g?'alıcı':'verici','','start')+L(64,y,396,y,'faint');for(let i=0;i<=(g?9:10);i++)o+=L(66+i*k,y-10,66+i*k,y+10,g?'red':'');return o}).join('')+N(66,88,'küçük fark her bitte birikir','','start'),'İki saat arasındaki fark giderek büyür');
F['4-5']=code(['önce','1','1','0','1'],[1,-1,1,0,-1],'AMI: darbeler sırayla artı ve eksi, 0 düz');
F['4-6']=bits([['0010','10100',{hi:[0,1,2,3,4]}],['0011','10101',{hi:[0,1,2,3,4]}]],'0010 yerine 10100, 0011 yerine 10101');
F['4-7']=tape([[60,'64 veri biti','fillblue'],[6,'2']],[[0,66,'66 bitin hepsi hatta']],'64 veri biti ve 2 ek bit, ölçeksiz');
F['4-8']=S(104,sine(0,42,110,26,1,'faint')+[0,1,2,3,4].map(i=>C(i*27.5,42-26*Math.sin(i/4*2*Math.PI),4,'fblue')).join('')+N(55,96,'1. an seç')+[14,33,52,71].map(y=>L(145,y,255,y,'faint')).join('')+[[158,18,14],[186,38,33],[214,66,71],[242,47,52]].map(([x,a,b])=>C(x,a,3,'paper')+C(x,b,4,'fblue')).join('')+N(200,96,'2. seviyeye çek')+['11','10','00','01'].map((t,i)=>T(306+i*28,48,t,'tblue')).join('')+N(348,96,'3. bit ver'),'Örnekleme, kuantalama, kodlama');
F['4-9']=band([[10,18,'yeter']],20,[0,5,10],'bin/s','5 kHz için eşik 10 bin örnek/s',[]);
F['4-10']=S(132,[0,1,2,3].map(v=>L(50,112-v*32,300,112-v*32,v===2?'blue thick':'faint')+T(40,117-v*32,v+' V',v===2?'tblue':'','end')).join('')+C(170,112-1.6*32,5,'fink')+A(170,54,170,50,'blue')+T(182,68,'1,6 V','','start')+N(310,53,'0,4 uzakta','tblue','start')+N(310,85,'0,6 uzakta','','start'),'1,6 V en yakın seviye olan 2 Vye çekilir');
F['4-11']=eq([['44 100','örnek/s'],['16 bit','örnek başına']],['705,6','kbit/s'],'44100 × 16 = 705,6 kbit/s');
F['4-12']=S(126,P('M20 96C90 92 110 24 200 22S310 70 380 84','faint thick')+P('M20 96V78H72V60H124V42H176V24H228V42H280V60H332V78H384','blue')+['1','1','1','1','0','0','0'].map((t,i)=>T(46+i*52,118,t,'tblue')).join(''),'Basamak girişi takip eder: yukarı 1, aşağı 0');
F['4-13']=S(126,[0,1,2,3,4,5,6,7].map(i=>A(56,10+i*11,166,10+i*11,'blue')).join('')+A(246,48,386,48,'blue')+N(111,116,'paralel: 8 yol, 8 bit')+N(316,116,'seri: 1 yol, 1 bit'),'Sekiz yol sekiz bit, tek yol bir bit taşır');
F['4-14']=bits([['8E1',['B','d','d','d','d','d','d','d','d','P','D'],{hi:[0,9,10],br:[1,8,'8 veri biti']}]],'Başlangıç, sekiz veri, parite ve duruş: 11 bit',44);
F['4-15']=tape([[8,'8 veri','fillblue'],[3,'3 ek']],[[0,11,'11 bitlik çerçeve']],'11 bitin 8i veri');
/* ---------- 5: carriers ---------- */
F['5-1']=S(100,sine(10,40,380,26,3,'blue')+P('M11 78v6H389v-6')+N(200,98,'1 saniyede 3 çevrim = 3 Hz'),'Bir saniyede üç çevrim');
F['5-2']=band([[500,650,'150 geniş']],800,[500,575,650],'kHz','500 ile 650 kHz arası, merkez 575');
F['5-3']=table(['Seçenek','Kuvvet','Bit'],[['2','2¹','1'],['8','2³','3'],['16','2⁴','4']],-1,'Seçenek sayısından bit sayısı');
F['5-4']=eq([['600','baud'],['3 bit','sembol başına']],['1800 bit/s','bit hızı'],'600 × 3 = 1800 bit/s');
const ook=(b,labs,alt)=>{const k=364/b.length;return S(labs?84:92,b.map((v,i)=>L(30+i*k,labs?20:6,30+i*k,76,'faint')+(v?sine(30+i*k,48,k,22,2,'blue'):L(30+i*k,48,30+(i+1)*k,48,'blue'))+(labs?T(30+(i+.5)*k,14,labs[i]):T(30+i*k,90,i,'small'))).join('')+L(394,labs?20:6,394,76,'faint')+(labs?'':T(394,90,b.length,'small')),alt)};
F['5-5']=ook([1,1,0,1],'1101','Dalga olan aralık 1, düz aralık 0');
F['5-6']=S(116,L(40,56,330,56,'red dash')+T(338,61,'eşik','tred','start')+L(40,100,330,100)+[[90,.8,'0,8 → 1'],[190,.4,'0,4 → 0'],[290,.9,'0,9 → 1']].map(([x,v,t])=>L(x,100,x,100-v*88,'faint')+C(x,100-v*88,6,v>.5?'fblue':'fink')+T(x+(x>200?-10:10),v>.5?100-v*88-2:86,t,'',x>200?'end':'start')).join(''),'Eşiğin üstü 1, altı 0');
F['5-7']=band([],10,[0,6.5],'kHz','5 ve 8 kHz tonları, merkez 6,5',[[5,'5'],[8,'8']]).replace('</svg>',A(252,40,287,40)+A(224,40,189,40)+T(238,45,'3')+'</svg>');
F['5-8']=S(92,sine(30,52,170,24,2,'blue')+sine(200,52,170,24,2,'blue',Math.PI)+L(200,20,200,84,'dash')+T(115,14,'0')+T(285,14,'1')+N(200,92,'burada dalga ters döner'),'BPSKde 1 gelince dalga ters döner');
F['5-9']=tape([[1,'11','fillblue'],[1,'01'],[1,'00']],[[0,1,'1. sembol'],[1,2,'2. sembol'],[2,3,'3. sembol']],'110100 dizisi üç QPSK sembolü eder');
F['5-10']=S(150,L(40,72,360,72)+L(200,6,200,140)+T(372,77,'I')+T(214,14,'Q')+L(290,72,290,102,'blue dash')+L(200,102,290,102,'blue dash')+C(290,102,6,'fblue')+T(302,120,'(3, −1)','tblue','start')+N(290,62,'3')+N(188,107,'−1'),'I 3, Q −1 olan tek sembol');
F['5-11']=S(146,plane(20,8,17)+T(180,56,'8 × 8 = 64 nokta','','start')+T(180,82,'64 = 2⁶','','start')+T(180,108,'6 bit','tblue','start'),'64-QAM takımyıldızı');
F['5-12']=S(154,plane(60,4,34,[0,0])+[0,1,2,3].map(i=>N(60+i*34,146,['−3','−1','+1','+3'][i])+N(38,18+i*34,['+3','+1','−1','−3'][i],'','end')).join('')+T(212,30,'0010','tblue','start')+T(212,58,'00 → I = −3','','start')+T(212,82,'10 → Q = +3','','start'),'0010 etiketi sol üst noktayı seçer');
F['5-13']=S(100,L(10,66,390,66)+L(200,20,200,66,'thick')+P('M200 66V40L110 52V66Z','fillblue')+P('M200 66V40L290 52V66Z','fillblue')+T(200,10,'taşıyıcı')+T(155,86,'3 kHz','tblue')+T(245,86,'3 kHz','tblue'),'Taşıyıcının iki yanında 3 kHzlik yan bantlar');
F['5-14']=S(94,L(10,56,390,56)+L(200,14,200,56,'thick')+R(50,26,150,30,'fillblue')+R(200,26,150,30,'fillblue')+R(20,26,30,30,'paper')+R(350,26,30,30,'paper')+T(125,46,'20','tblue')+T(275,46,'20','tblue')+T(35,46,'4')+T(365,46,'4')+N(200,78,'iki yanda sapma + mesaj: 2 × 24 = 48 kHz'),'Carson: iki yanda 20 + 4 kHz');
F['5-15']=S(84,sine(20,38,120,24,2,'blue')+sine(140,38,120,24,2,'blue',Math.PI/2)+sine(260,38,120,24,2,'blue',Math.PI*1.5)+L(140,6,140,70,'dash')+L(260,6,260,70,'dash')+N(200,82,'boyu ve sıklığı aynı, başlangıç noktası kayıyor'),'Fazı kayan sinyal');
/* ---------- 6: multiplexing and spread spectrum ---------- */
F['6-1']=S(142,[0,1].map(g=>{const x=24+g*204;let o='';for(let i=0;i<3;i++)o+=g?R(x+i*52,8,52,96,i?'paper':'fillblue')+T(x+26+i*52,61,'ABC'[i],i?'':'tblue'):R(x,8+i*32,156,32,i?'paper':'fillblue')+T(x+78,29+i*32,'ABC'[i],i?'':'tblue');return o+N(x+78,122,'zaman →')+N(x+78,140,g?'zaman bölünmüş':'frekans bölünmüş','tblue')}).join('')+`<text class="n" transform="translate(14 56) rotate(-90)" text-anchor="middle">frekans</text>`,'Frekansın ve zamanın bölünmesi');
F['6-2']=tape([[5,'1','fillblue'],[1.2,'','dash'],[5,'2','fillblue'],[1.2,'','dash'],[5,'3','fillblue']],[[5,6.2,'boşluk'],[11.2,12.4,'boşluk']],'Üç kanal arasında iki boşluk');
F['6-3']=tape([[50,'50','fillblue'],[12,'5','dash'],[50,'50','fillblue'],[12,'5','dash'],[50,'50','fillblue']],[[0,174,'3 × 50 + 2 × 5 = 160 kHz']],'Üç kanal ve iki koruma bandı');
F['6-4']=S(112,[0,1,2].map(i=>L(40,22+i*32,120,22+i*32,i===1?'blue':'')+T(30,27+i*32,'λ'+'₁₂₃'[i],i===1?'tblue':'','end')+L(280,22+i*32,360,22+i*32,i===1?'blue':'')+T(370,27+i*32,'λ'+'₁₂₃'[i],i===1?'tblue':'','start')).join('')+P('M120 8L150 40V68L120 100Z','paper')+P('M280 8L250 40V68L280 100Z','paper')+R(150,46,100,16,'fillblue')+N(200,84,'tek fiber'),'Üç dalga boyu tek fiberde birleşir ve ayrılır');
F['6-5']=tape([0,1,2].flatMap(i=>[[1,'A',i?'':'fillblue'],[1,'B',i?'':'fillblue']]),[[0,2,'1 çerçeve'],[2,4,'1 çerçeve'],[4,6,'1 çerçeve']],'İki kaynaklı TDM çerçeveleri');
F['6-6']=fan(['A 800','B 800','C 800'],'MUX','3200',-1,'dördüncü kaynak D de 800 bit/s','Kaynak hızları toplanır').replace('</svg>',P('M200 104V73')+box(200,112,'D 800')+'</svg>').replace(/<text[^>]*>dördüncü[^<]*<\/text>/,'');
F['6-7']=gantt([['kaynak',Array.from({length:6},(_,i)=>[i,1,'b'+(i+1),'fillblue'])],['çerçeve',[[0,2,'1'],[2,2,'2'],[4,2,'3']]]],6,[],'','Kaynağın her iki baytı bir çerçeveye girer');
F['6-8']=bits([['çerçeve',['v','v','v','v','v','v','v','v','v','e'],{hi:[9],c:'red',br:[0,8,'9 veri biti']}]],'Dokuz veri biti ve bir ek bit',66);
F['6-9']=bits([['sabit',['A',' ','C','A',' ','C'],{dash:[1,4],hi:[]}],['ihtiyaca',['A','C','A','C','A','C'],{hi:[0,1,2,3,4,5]}]],'Sabit düzende susanın yeri boş kalır, istatistikselde dolar');
F['6-10']=hop([2,4,1,3,2,4],4,0,'Verici her aralıkta başka kanala atlar');
F['6-11']=bits([['gönderici','2413'],['alıcı','–241',{hi:[0,1,2,3],c:'red'}]],'Bir aralık geç kalan alıcı hiç aynı kanalda buluşmaz');
F['6-12']=hop([1,2,4,2],4,2,'Bozucu kanal 2de, iki aralıkta çakışma');
F['6-13']=bits([['kod','1100'],['0 için','1100'],['1 için','0011',{hi:[0,1,2,3]}]],'0 kodun kendisi, 1 kodun tersi');
F['6-14']=S(98,R(20,8,360,30,'fillblue')+T(200,28,'1 bit','tblue')+Array.from({length:11},(_,i)=>R(20+i*32.73,46,32.73,26,'paper')).join('')+N(200,92,'11 chip, aynı sürede'),'Bir bit on bir chipe yayılır');
F['6-15']=bits([['sonuç','11011',{hi:[2],c:'red',br:[0,4,'dört 1, bir 0: karar 1']}]],'Çoğunluk 1');
/* ---------- figures that belong to the question itself (from the slides) ---------- */
F.q={
'3-2':S(110,L(40,8,40,88,'faint')+L(40,48,392,48)+sine(40,48,352,32,2,'blue line')+[0,1,2].map(i=>L(40+i*176,44,40+i*176,52)+T(40+i*176,104,i,'small')).join('')+N(30,20,'V','','end')+N(300,104,'zaman (ms)'),'İki milisaniyede iki çevrim; ardışık tepeler arası 1 ms'),
'3-7':S(108,[t=>.5*Math.sin(t*4*Math.PI),t=>.78*Math.sin(t*4*Math.PI)+.3*Math.sin(t*12*Math.PI),t=>Math.sin(t*4*Math.PI)+.2*Math.sin(t*71)+.12*Math.sin(t*127)].map((f,g)=>{const x=6+g*136,m=q=>{let d='';for(let i=0;i<=116;i++)d+=(i?'L':'M')+r(x+i)+' '+r(58-30*q(i/116));return d};return T(x+58,14,['I','II','III'][g])+L(x,58,x+116,58,'faint')+P(m(t=>Math.sin(t*4*Math.PI)),'gray')+P(m(f),'blue line')}).join('')+N(6,106,'gri: giriş, mavi: çıkış','','start'),'Üç çıkış: I küçük genlikli aynı biçim, II biçimi farklı, III titreşimli'),
'4-1':code('',[1,-1,-1,1],'Dört aralıkta seviyeler: artı, eksi, eksi, artı',{ticks:1,labs:0}),
'4-3':code('',[1,-1,1,-1,-1,1,-1,1],'Dört bitlik Manchester dalgası',{div:2,ticks:1,labs:0}),
'4-8':S(104,L(20,44,390,44,'faint')+sine(20,44,360,30,1,'gray')+[0,1,2,3,4].map(i=>C(20+i*90,44-30*Math.sin(i/4*2*Math.PI),5,'fblue')+T(20+i*90,96,['0','0,25','0,50','0,75','1,00'][i],'small')).join(''),'Dalga üzerinde eşit aralıklı beş nokta'),
'4-10':S(62,L(20,20,380,20,'faint')+['0,5 V','1,5 V','2,5 V','3,5 V'].map((t,i)=>C(50+i*100,20,6,'fblue')+T(50+i*100,50,t)).join(''),'Temsil seviyeleri 0,5; 1,5; 2,5 ve 3,5 volt'),
'5-5':ook([0,1,0,1],null,'Dört aralık: düz, dalga, düz, dalga')};
return F})();
