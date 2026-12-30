// Drawing helpers. Units are inches; y grows down. Each shape stands on y=0 and rises to -h.
const f1=n=>Math.round(n*100)/100;
const R=(x,y,w,h,c,r=.2,e='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(w,.05))}" height="${f1(Math.max(h,.05))}" rx="${r}" fill="${c}" ${e}/>`;
const E=(x,y,rx,ry,c,e='')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}" ${e}/>`;
const D=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`;
const L=(d,c,w=.3,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const SH='rgba(20,18,16,.16)',HI='rgba(255,255,255,.35)',LN='rgba(30,28,26,.28)';
const st=`stroke="${LN}" stroke-width=".14"`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shade=(x,h,w=.8)=>R(x,-h,w,h,SH,.2);
const G={
 box:(w,h,o)=>R(0,-h,w,h,o.c,.2,st)+(o.t?R(w*.12,-h*.72,w*.76,h*.4,o.t,.1):R(w*.15,-h*.65,w*.7,h*.28,HI,.1))+shade(w-w*.14,h,w*.14),
 boxes:(w,h,o)=>many(o.n,i=>`<g transform="translate(${f1(i*w/o.n)} 0)">${G.box(w/o.n-.2,h*(i%2?1:.93),{c:o.c[i%o.c.length],t:i&&o.t2?o.t2:o.t})}</g>`),
 can:(w,h,o)=>o.seg?many(o.seg,i=>`<g transform="translate(0 ${f1(-i*h/o.seg)})">${G.can(w,h/o.seg-.1,{c:o.c,t:o.t})}</g>`):R(0,-h,w,h,o.c,.3,st)+(o.t?R(0,-h*.62,w,h*.3,o.t,0):'')+R(0,-h,w,.35,'#c9cdd0',.15)+R(0,-.3,w,.3,'#b4b9bd',.1)+R(w*.15,-h,w*.12,h,HI,0),
 jars:(w,h,o)=>{const u=w/o.n,s=o.seg||1,hh=h/s;return many(o.n,i=>many(s,k=>`<g transform="translate(${f1(i*u+.12)} ${f1(-k*hh)})">`+R(0,-hh*.84,u-.24,hh*.84,'rgba(225,235,236,.7)',.5,st)+R(.15,-hh*.68,u-.54,hh*.62,o.c,.35)+R(u*.12,-hh,u*.76,hh*.18,o.l[i%o.l.length],.2)+(o.tin?R(0,-hh*.84,u-.24,hh*.84,'#33221f',.3)+R(.25,-hh*.62,u-.74,hh*.46,o.c,.1):'')+R(u*.16,-hh*.8,u*.1,hh*.7,HI,.1)+'</g>'))},
 bottle:(w,h,o)=>D(`M0 0V${f1(-h*.6)}Q0 ${f1(-h*.72)} ${f1(w*.32)} ${f1(-h*.78)}V${f1(-h*.9)}H${f1(w*.68)}V${f1(-h*.78)}Q${w} ${f1(-h*.72)} ${w} ${f1(-h*.6)}V0Z`,o.c,st)+R(w*.28,-h,w*.44,h*.12,o.cap||'#333',.15)+(o.t?R(w*.06,-h*.52,w*.88,h*.34,o.t,.05):'')+R(w*.14,-h*.58,w*.1,h*.54,HI,.1),
 bag:(w,h,o)=>D(`M${f1(w*.06)} 0Q${f1(-w*.05)} ${f1(-h*.5)} ${f1(w*.12)} ${f1(-h*.9)}L${f1(w*.2)} ${-h}L${f1(w*.84)} ${f1(-h*.97)}L${f1(w*.9)} ${f1(-h*.86)}Q${f1(w*1.05)} ${f1(-h*.45)} ${f1(w*.95)} 0Z`,o.c,st)+(o.c2?D(`M${f1(w*.03)} ${f1(-h*.36)}Q${f1(w*.5)} ${f1(-h*.5)} ${f1(w*.98)} ${f1(-h*.36)}L${f1(w*.95)} ${f1(-h*.08)}Q${f1(w*.5)} ${f1(-h*.02)} ${f1(w*.05)} ${f1(-h*.08)}Z`,o.c2):'')+L(`M${f1(w*.3)} ${f1(-h*.92)}Q${f1(w*.36)} ${f1(-h*.6)} ${f1(w*.28)} ${f1(-h*.4)}M${f1(w*.72)} ${f1(-h*.9)}Q${f1(w*.66)} ${f1(-h*.7)} ${f1(w*.74)} ${f1(-h*.55)}`,SH,.2),
 tub:(w,h,o)=>R(0,-h*.84,w,h*.84,o.c,.5,st)+R(-.1,-h,w+.2,h*.2,o.lid,.3)+(o.t?R(w*.14,-h*.6,w*.72,h*.34,o.t,.15):'')+(o.clear?R(w*.12,-h*.4,w*.76,h*.36,'rgba(255,255,255,.6)',.2):'')+R(w*.12,-h*.8,w*.1,h*.7,HI,.1),
 bin:(w,h,o)=>R(0,-h*.88,w,h*.88,o.see?'rgba(236,242,244,.85)':o.c,.5,st)+(o.see==='fill'?R(.35,-h*.7,w-.7,h*.66,o.c,.3):'')+(o.see==='plates'?`<g transform="translate(${f1(w*.12)} -.4)">${G.plates(w*.76,h*.66,{c:['#f3ece2','#d9a49a','#f3ece2','#d9a49a','#f3ece2']})}</g>`:'')+R(-.25,-h,w+.5,h*.16,o.lid,.3)+(o.t==='cross'?R(w/2-.35,-h*.62,.7,2,'#c8473f',.1)+R(w/2-1,-h*.62+.65,2,.7,'#c8473f',.1):'')+(o.t==='paw'?E(w/2,-h*.34,.95,.75,'#8b5a3c')+E(w/2-1.1,-h*.5,.34,.44,'#8b5a3c')+E(w/2-.4,-h*.58,.34,.46,'#8b5a3c')+E(w/2+.4,-h*.58,.34,.46,'#8b5a3c')+E(w/2+1.1,-h*.5,.34,.44,'#8b5a3c'):'')+R(w*.36,-h*.86,w*.28,.35,SH,.15),
 plates:(w,h,o)=>{const n=o.c.length,u=h/n;return many(n,i=>D(`M${f1(w*.22)} ${f1(-i*u)}H${f1(w*.78)}L${w} ${f1(-(i+1)*u+.08)}Q${f1(w/2)} ${f1(-(i+1)*u+.3)} 0 ${f1(-(i+1)*u+.08)}Z`,o.c[i],st))},
 bowls:(w,h,o)=>{if(o.two){return `<g>${G.bowls(w/2-.2,h,{...o,two:0})}</g><g transform="translate(${w/2+.2} 0)">${G.bowls(w/2-.2,h,{...o,two:0})}</g>`}const n=o.n,b=n>1?h*.42:h,u=n>1?(h-b)/(n-1):0;return many(n,i=>{const y=-i*u,c=o.c2&&i%2?o.c2:o.c;return D(`M${f1(w*.3)} ${f1(y)}H${f1(w*.7)}Q${f1(w*.97)} ${f1(y-b*.35)} ${w} ${f1(y-b)}H0Q${f1(w*.03)} ${f1(y-b*.35)} ${f1(w*.3)} ${f1(y)}Z`,c,st+(o.clear?' fill-opacity=".75"':''))+R(0,y-b,w,.28,HI,.1)})},
 dish:(w,h,o)=>D(`M${f1(w*.12)} 0H${f1(w*.88)}L${w} ${f1(-h*.5)}H0Z`,o.c2,st)+D(`M${f1(w*.12)} ${f1(-h*.45)}H${f1(w*.88)}L${w} ${-h}H0Z`,o.c,st),
 glasses:(w,h,o)=>{const u=w/o.n;return many(o.n,i=>`<g transform="translate(${f1(i*u+.15)} 0)">`+D(`M0 0L${f1(u*.06)} ${-h}H${f1(u*.94-.3)}L${f1(u-.3)} 0Z`,'rgba(214,232,235,.62)','stroke="#8fa9ae" stroke-width=".16"')+L(`M${f1(u*.24)} -.5V${f1(-h*.7)}`,'#fff',.25)+R(.2,-.5,u-.7,.4,'rgba(143,169,174,.5)',.1)+'</g>')},
 stems:(w,h,o)=>many(3,i=>{const u=w/3,x=i*u+u/2;return L(`M${f1(x-u*.28)} 0H${f1(x+u*.28)}M${f1(x)} 0V${f1(-h*.45)}`,'#93adb2',.2)+D(`M${f1(x-u*.32)} ${-h}Q${f1(x-u*.42)} ${f1(-h*.45)} ${f1(x)} ${f1(-h*.45)}Q${f1(x+u*.42)} ${f1(-h*.45)} ${f1(x+u*.32)} ${-h}Z`,'rgba(214,232,235,.6)','stroke="#93adb2" stroke-width=".16"')}),
 mugs:(w,h)=>['#a04a7c','#f4f1ea','#f6e9e6','#fafafa'].map((c,i)=>{const u=w/4;return `<g transform="translate(${f1(i*u)} 0)">`+L(`M${f1(u*.7)} ${f1(-h*.75)}q${f1(u*.34)} .1 ${f1(u*.22)} ${f1(h*.35)}q-.1 .5 ${f1(-u*.24)} .5`,i?'#d9d5cc':'#c79a3b',.45)+R(.1,-h*(i==2?1:.86),u*.7,h*(i==2?1:.86),c,.5,st)+(i==2?many(3,k=>R(.5,-h*.8+k*1.1,u*.45,.4,'#c8505a',.1)):'')+(i==1?L(`M.6 ${f1(-h*.4)}l.5 -.8 .4 .6 .5 -.9`,'#666',.14):'')+'</g>'}).join(''),
 meds:(w,h)=>`${G.bottle(2,h,{c:'#7db7dc',cap:'#dfe8ee'})}<g transform="translate(2.3 0)">${G.bottle(2.6,h*.85,{c:'#c5203f',t:'#fff',cap:'#9c1630'})}</g><g transform="translate(5.1 0)">${many(5,i=>R(.4+i*.9,-h*.72-(i%2)*.5,.75,3,['#7ed321','#d43f9b','#e9dcc0','#2d9b57','#d8cf9a'][i],.1))}${G.basket(5.4,2.6,{c:'#fff'})}</g><g transform="translate(10.6 0)">${G.bag(1.9,h,{c:'#6a2d86'})}</g><g transform="translate(12.6 0)">${G.bottle(2.3,h*.72,{c:'#f4f4f4',t:'#e2622d',cap:'#fff'})}</g>`,
 sticks:(w,h)=>many(5,i=>R(i%2*.4,-(i+1)*h/5,w-.6,h/5-.05,i>2?'#2b3fa0':'#d8392f',.1)),
 flat:(w,h,o)=>R(0,-h,w,h,o.c,Math.min(.4,h/2),st)+(o.grid?many(3,i=>many(3,k=>R(.4+i*w/3.2,-h+.4+k*h/3.2,w/4.2,h/4.4,'#454b58',.2))):''),
 clear:(w,h,o)=>{const u=h/o.n;return many(o.n,i=>R(0,-(i+1)*u+.08,w,u-.1,o.c||'#eef3f4',.5,st+' fill-opacity=".85"')+(o.f?o.f.map((c,k)=>R(.35+k*(w-.7)/o.f.length,-(i+1)*u+u*.32,(w-.7)/o.f.length-.12,u*.6,c,.15)).join(''):'')+R(-.12,-(i+1)*u,w+.24,Math.min(.6,u*.22),o.l?o.l[i%o.l.length]:'#cfd9dc',.2))},
 cup:(w,h,o)=>R(w*.3,-h,.6,h*.5,'#ee7a3a',.2)+R(w*.5,-h*.94,1.2,h*.4,'#f3d6d2',.1)+R(w*.1,-h*.86,1.1,h*.4,'#e7dfe8',.1)+D(`M${f1(w*.12)} 0L0 ${f1(-h*.62)}H${w}L${f1(w*.88)} 0Z`,o.c,st),
 goblet:(w,h)=>D(`M${f1(w*.25)} 0H${f1(w*.75)}L${f1(w*.6)} ${f1(-h*.12)}V${f1(-h*.32)}Q${w} ${f1(-h*.5)} ${f1(w*.92)} ${-h}H${f1(w*.08)}Q0 ${f1(-h*.5)} ${f1(w*.4)} ${f1(-h*.32)}V${f1(-h*.12)}Z`,'#8f7648',st)+L(`M${f1(w*.12)} ${f1(-h*.6)}L${f1(w*.8)} ${f1(-h*.95)}M${f1(w*.2)} ${f1(-h*.95)}L${f1(w*.88)} ${f1(-h*.6)}`,'rgba(255,240,200,.35)',.2),
 corks:()=>[[0,0],[1.4,0],[2.8,0],[.8,1.1],[2.1,1.1]].map(p=>R(p[0],-p[1]-1,1.2,1,'#d5b48a',.3,st)).join(''),
 bottles2:(w,h)=>`${R(0,-h*.82,2.7,h*.82,'#c3283a',.6,st)}${R(.3,-h,2.1,h*.2,'#aeb5ba',.3)}${R(3.1,-h*.84,2.9,h*.84,'#f7f5f1',.6,st)}${R(3.5,-h,2.1,h*.18,'#1c1d20',.3)}${R(3.6,-h*.5,1.9,2.6,'#e9b73a',.4)}`,
 tubs2:(w,h)=>`${G.tub(3.8,h,{c:'#1f2226',lid:'#111',t:'#3a3f46'})}<g transform="translate(3.6 0)">${G.tub(3.9,h*.72,{c:'#f4f6f8',lid:'#fff',t:'#1f56b5'})}</g>`,
 scoop:(w,h)=>E(.9,-h*.55,.9,1,'#aeb4b8',st)+L(`M1.6 ${f1(-h*.6)}L${w} ${f1(-h*.9)}`,'#8f969b',.35)+R(1.2,-1,1.4,1,'#c0c5c8',.2,st),
 grater:(w,h)=>D(`M0 0L${f1(w*.16)} ${f1(-h*.78)}H${f1(w*.84)}L${w} 0Z`,'#c0c6ca',st)+R(w*.2,-h,w*.6,h*.24,'#22262d',.5)+many(5,i=>many(4,k=>E(w*.28+k*w*.15,-h*.12-i*h*.13,.16,.2,'#82898e'))),
 basket:(w,h,o)=>(o.t?o.t.map((c,i)=>R(.4+i*(w-.8)/o.t.length,-h-1+(i%2)*.7,(w-.8)/o.t.length-.1,h*.8,c,.3)).join(''):'')+D(`M${f1(w*.06)} 0L0 ${-h}H${w}L${f1(w*.94)} 0Z`,o.c,st)+many(Math.floor(w/1.1),i=>many(2,k=>E(.8+i*1.1,-h*.3-k*h*.3,.2,.24,'rgba(60,70,75,.3)'))),
 pcups:(w,h)=>many(2,k=>many(6,i=>R(i*w/7+(k*.6),-(k+1)*h/2.1,w/7+.5,h/2.2,'#f8f7f3',.3,st))),
 whisk:(w,h,o)=>R(w/2-.25,-h,.5,h*.42,o.c,.2)+many(3,i=>L(`M${w/2} ${f1(-h*.6)}Q${f1(w/2-w*.5+i*.1)} ${f1(-h*.1)} ${w/2} 0Q${f1(w/2+w*.5-i*.4)} ${f1(-h*.1)} ${w/2} ${f1(-h*.6)}`,o.c,.13)),
 blender:(w,h)=>D(`M0 0L${f1(w*.1)} ${f1(-h*.78)}Q${w/2} ${f1(-h*.92)} ${f1(w*.9)} ${f1(-h*.78)}L${w} 0Z`,'#1f2125',st)+R(w*.34,-h,w*.32,h*.2,'#2f3238',.2)+R(w*.2,-h*.6,w*.6,h*.38,'#bfc4c7',.2)+R(w*.28,-h*.52,w*.44,.9,'#2c3f78',.1),
 mbowls:(w,h)=>['#2b4f78','#a9b58c','#ece6da'].map((c,i)=>R(i*.15,-(i+1)*h/3+.05,w-i*.3,h/3-.05,c,.9,st)+R(i*.15+.4,-(i+1)*h/3+.5,w-1-i*.3,.3,HI,.1)).join(''),
 mwhisk:(w,h)=>many(2,k=>`<g transform="translate(${k*2.6} ${k?0:0})">`+D(`M.2 0Q-.2 ${f1(-h*.3)} .8 ${f1(-h*.55)}H1.6Q2.6 ${f1(-h*.3)} 2.2 0Z`,k?'#caa874':'#a9bda9',st)+R(.75,-h*(k?.86:1),.9,h*.42,'#d9b980',.2)+'</g>')+E(w-.7,-1,.8,.8,'#c7ccd0',st),
 spinlid:(w,h)=>R(w*.3,-1,w*.4,1,'#55b52f',.4)+R(w*.4,-h,w*.2,h,'#6fce3f',.3)+E(w/2,-h*.42,w/2,.8,'rgba(222,232,234,.85)',st),
 pot:(w,h,o)=>{const H=o.lid?h*.72:h;return (o.h||o.one?R(w*.92,-H*.86,w*.5,.8,o.h||'#1d1e21',.35):R(-1,-H*.82,w+2,.8,'#2a2b2e',.3))+R(0,-H,w,H,o.c,.7,st)+R(w*.08,-H+.3,w*.09,H-.7,HI,.3)+shade(w-.9,H,.9)+(o.lid?D(`M-.2 ${f1(-H)}Q${w/2} ${f1(-h*1.02)} ${f1(w+.2)} ${f1(-H)}Z`,'rgba(190,200,205,.95)',st)+R(w/2-.6,-h,1.2,h*.12,'#222',.2):'')},
 pan:(w,h,o)=>{const W=o.one?w*.66:w*.68;return R(W-.4,-h*.86,w-W+.4,.8,'#17181a',.35)+D(`M${f1(W*.12)} 0H${f1(W*.88)}L${f1(W)} ${-h}H0Z`,o.c,st)+R(0,-h,W,.35,HI,.1)},
 panlid:(w,h)=>G.pan(w,h*.6,{c:'#a89a7c',one:1})+`<g transform="translate(.2 ${f1(-h*.6)})">${G.lid(w*.63,h*.42,{c:'#ee6c1c'})}</g>`,
 mesh:(w,h)=>many(2,i=>`<g transform="translate(${f1(i*w*.4)} 0)">${E(w*.28,-h*.45,w*.28,h*.44,'#a9aeb1',st)}${many(4,k=>L(`M${f1(w*.06+k*w*.13)} ${f1(-h*.7)}V${f1(-h*.2)}`,'rgba(60,66,70,.35)',.14))}${L(`M${f1(w*.56)} ${f1(-h*.6)}L${f1(w*.72)} ${f1(-h*.95)}`,'#7d8387',.45)}</g>`),
 wraps:(w,h,o)=>o.c.map((c,i)=>`<g transform="translate(${i*.6} ${f1(-i*h/3)})">${R(0,-h/3+.1,w-1.4,h/3-.1,c,.15,st)}${R(1,-h/3+.5,w*.4,h/3-1,HI,.1)}</g>`).join(''),
 upright:(w,h,o)=>o.c.map((c,i)=>{const u=w/o.c.length;return R(i*u,-h,u-.15,h,c,.15,st)+R(i*u+.4,-h*.8,u-.95,h*.45,HI,.1)}).join(''),
 uprights:(w,h,o)=>many(2,i=>R(i*w/2,-h+i*.8,w/2-.3,h-i*.8,o.c,.3,st)+L(`M${f1(i*w/2+w/5)} -1V${f1(-h+2.4)}`,'rgba(120,80,40,.35)',.15)),
 stick:(w,h,o)=>R(0,-h,w,h,o.c,.4,st),
 lids:(w,h)=>many(3,i=>E(w*.3+i*w*.2,-h/2,w*.26,h/2,'rgba(176,186,191,.9)',st)+E(w*.3+i*w*.2,-h/2,.5,.6,'#222')),
 pump:(w,h,o)=>R(0,-h*.72,w,h*.72,o.c,.5,st)+R(w*.38,-h,w*.24,h*.3,o.p,.1)+R(-.2,-h,w*.7,.55,o.p,.2),
 pumps:(w,h)=>many(2,i=>`<g transform="translate(${f1(i*w/2)} 0)">${G.pump(w/2-.3,h,{c:'#17181a',p:'#26282b'})}</g>`),
 sprays:(w,h,o)=>many(2,i=>{const c=o.alt?['#2467c2','#7fb5cf'][i]:['#2f8fd0','#12806a'][i],t=o.alt?['#e9edf0','#2467c2'][i]:['#d8232e','#1b1c1e'][i],u=w/2;return `<g transform="translate(${f1(i*u)} 0)">`+R(.1,-h*.66,u-.4,h*.66,c,.6,st)+(i&&!o.alt?R(.1,-h*.5,u-.4,h*.12,'#f1dc2f',0):R(.4,-h*.4,u-1,h*.2,HI,.1))+R(u*.32,-h*.82,u*.26,h*.18,t,0)+D(`M${f1(u*.1)} ${-h}H${f1(u*.75)}L${f1(u*.68)} ${f1(-h*.82)}H${f1(u*.3)}Z`,t)+'</g>'}),
 jugs:(w,h)=>many(2,i=>{const u=w/2;return `<g transform="translate(${f1(i*u)} 0)">`+D(`M0 0V${f1(-h*.6)}Q0 ${f1(-h*.85)} ${f1(u*.36)} ${f1(-h*.9)}H${f1(u*.6)}Q${f1(u*.95)} ${f1(-h*.8)} ${f1(u*.95)} ${f1(-h*.5)}V0Z`,'#dfe5e6',st)+R(u*.34,-h,u*.28,h*.12,i?'#c9ced2':'#2b6b58',.1)+'</g>'}),
 drawers:(w,h)=>many(2,k=>R(0,-(k+1)*h/2.3,w,h/2.4,'rgba(226,236,238,.8)',.3,st))+R(1,-1.8,2.4,1.4,'#f1d02f',.3)+R(3.8,-2.2,1.8,1.7,'#2f63b5',.2)+R(1,-h*.44-1.6,3,1.3,'#8cc9c4',.4)+E(w*.62,-h*.8,1.6,1.2,'#c79a5f',st)+R(w*.46,-h*.72,3,1.1,'#efe6d2',.2),
 cutlery:(w,h,o)=>{const n=o.n||Math.round(w/1.05);return R(-.1,-h,w,h,'rgba(120,78,40,.12)',.2)+many(n,i=>{const x=i*w/n+w/n/2-.2;if(o.c)return R(x-.15,-h*.62,.55,h*.6,o.c,.2)+E(x+.1,-h*.76,.5,h*.2,o.c);return i<3?R(x,-h*.95,.3,h*.9,['#8a4b22','#243a63','#b98a4a'][i],.1):R(x,-h*.6,.28,h*.55,'#b5bbbf',.1)+(i<6?many(3,k=>R(x-.3+k*.35,-h*.95,.2,h*.36,'#b5bbbf',.08)):E(x+.12,-h*.78,.42,h*.18,'#b5bbbf'))})},
 lidsup:(w,h)=>many(5,i=>`<g transform="translate(${f1(i*w/6)} 0) rotate(8)">${R(0,-h+i%2,.7,h-i%2,['#8fd0da','#dfe6e8','#6fb9d6','#dfe6e8','#8fd0da'][i],.25,st)}</g>`),
 board:(w,h,o)=>(o.two?R(1.2,-h-1.2,w-1,h,'#c79b61',.7,st):'')+R(0,-h,w-(o.two?1:0),h,o.c,.8,st)+(o.c==='#8b8781'?'':L(`M${w*.3} ${f1(-h+1.6)}H${w*.62}`,'rgba(70,45,20,.45)',.6))+many(3,i=>L(`M${f1(w*.18+i*w*.24)} -1V${f1(-h+3)}`,'rgba(90,60,25,.12)',.3)),
 colander:(w,h)=>L(`M-.3 ${f1(-h*.86)}q-1.2 .8 .4 1.6M${w+.3} ${f1(-h*.86)}q1.2 .8 -.4 1.6`,'#a9afb3',.35)+R(w*.12,-h-.7,w*.7,1.2,'#b3b9bd',.4)+G.bowls(w,h,{n:1,c:'#f7f6f2'})+many(3,k=>many(7-k*2,i=>E(w*.2+k*w*.09+i*w*.1,-h*.7+k*1.3,.2,.2,'#a3a7a8'))),
 btool:(w,h)=>R(0,-h*.95,w*.6,1.1,'#1b1c1f',.4)+D(`M${f1(w*.5)} ${f1(-h)}H${f1(w*.8)}L${w} 0H${f1(w*.4)}Z`,'#26282c',st),
 toaster:(w,h)=>R(.8,-.7,1.2,.7,'#222',.1)+R(w-2,-.7,1.2,.7,'#222',.1)+R(0,-h,w,h-.5,'#aeb3b6',.6,st)+R(0,-h,w,.7,'#c9cdd0',.4)+R(w*.36,-h+1.2,w*.28,1.9,'#14181d',.2)+`<text x="${w/2}" y="${-h+2.7}" font-size="1.3" fill="#9fd0e8" text-anchor="middle" font-family="sans-serif">4:59</text>`+E(w*.2,-h+2.2,1,1,'#d8dbdd',st)+E(w*.8,-h+2.2,1,1,'#d8dbdd',st)+R(w*.07,-h+4,w*.86,h-5.4,'#23201e',.4)+R(w*.09,-h+5.6,w*.82,.25,'#77706a',0)+R(w*.09,-h+8,w*.82,.25,'#77706a',0)+R(w*.05,-h+3.7,w*.9,.7,'#dfe2e4',.3)+D(`M${f1(w*.12)} ${f1(-1.6)}L${f1(w*.4)} ${f1(-h+4.6)}H${f1(w*.52)}L${f1(w*.24)} -1.6Z`,'rgba(255,255,255,.08)'),
 cloths:(w,h)=>R(1,-1.8,w-3,1.8,'rgba(215,228,230,.9)',.3,st)+D(`M0 -1.4Q${w*.2} ${f1(-h*1.1)} ${w*.42} ${f1(-h*.7)}L${w*.5} -1.4Z`,'#d9cdb8',st)+D(`M${w*.35} -1.4Q${w*.5} ${f1(-h*1.1)} ${w*.85} ${f1(-h*.95)}L${w} -.8L${w*.8} -1.4Z`,'#a3c193',st)+D(`M${w*.4} ${f1(-h*.75)}Q${w*.6} ${f1(-h*1.35)} ${w*.86} ${f1(-h*.95)}Z`,'#44525f',st),
 lid:(w,h,o)=>E(w/2,-.8,w/2,.8,'rgba(186,196,200,.95)',st)+L(`M${f1(w*.3)} -1.2Q${w/2} ${f1(-h*1.25)} ${f1(w*.7)} -1.2`,o.c,.7),
 knives:(w,h)=>many(4,i=>many(2,k=>`<g transform="translate(${f1(1.9+i*1.05+k*.5)} ${f1(-h*.5+i*.35-k*1.4)}) rotate(22)">${R(-.35,-3.6,.75,3.8,'#24262a',.3)}${R(-.35,-3.7,.75,.5,'#bcc1c4',.2)}</g>`))+D(`M0 -.8L${f1(w*.28)} ${f1(-h*.62)}L${f1(w*.95)} ${f1(-h*.44)}V0H${f1(w*.22)}Z`,'#7a4a2b',st)+D(`M${f1(w*.95)} ${f1(-h*.44)}L${w} ${f1(-h*.4)}V0H${f1(w*.95)}Z`,SH),
 towel:(w,h)=>R(0,-h,w,h,'#eceae6',.3,st)+many(6,i=>R(.6+i*w/6,-h,.7,h,'#8d9298',0))+L(`M${w*.35} ${-h+1}V-1M${w*.68} ${-h+1}V-1`,SH,.4),
 spices:(w,h)=>{const n=Math.round(w/1.75),u=w/n,t=h>7?3:3;return many(t,k=>many(n,i=>{const c=['#7a2e1d','#e7b9ac','#e6d8b5','#b9752c','#5c6b34','#9a8a5a','#d8d4cb','#3a2b20','#c0562b'][(i*2+k*3)%9],y=-(t-1-k)*h*.24;return R(i*u+.1,y-h*.4,u-.2,h*.4,'#e9edec',.2,st)+R(i*u+.2,y-h*.32,u-.4,h*.3,c,.1)+(k===2?R(i*u+.25,y-h*.22,u-.5,h*.14,'#fbfbf9',.05):'')+R(i*u+.05,y-h*.5,u-.1,h*.13,'#5b3324',.15)}))+R(-.2,-.7,w+.4,.7,'#4a2e22',.15)},
 rest:(w,h)=>E(1.5,-.7,1.5,.7,'#8f969a',st)+`<g transform="translate(1.6 -.8) rotate(-6)">${R(0,-.9,w-1.6,.42,'#aab0b4',.2)}${R(0,-.3,w-1.9,.42,'#8f969a',.2)}${R(w-2.6,-1,1.2,1.1,'#1c1d20',.4)}</g>`,
 cooker:(w,h)=>R(.8,-.6,w-1.6,.6,'#333',.2)+D(`M.6 -.4Q-.6 ${f1(-h*.5)} 1 ${f1(-h*.78)}Q${w/2} ${f1(-h*1.18)} ${w-1} ${f1(-h*.78)}Q${w+.6} ${f1(-h*.5)} ${w-.6} -.4Z`,'#f6f6f4',st)+D(`M1 ${f1(-h*.76)}Q${w/2} ${f1(-h*1.06)} ${w-1} ${f1(-h*.76)}L${w-2} ${f1(-h*.6)}H2Z`,'#5b5f63')+D(`M2 ${f1(-h*.6)}H${w-2}L${w-3.2} ${f1(-h*.16)}H3.2Z`,'#b9bdc0')+R(w/2-1.8,-h*.52,3.6,1.8,'#e8792c',.3)+R(w/2-1.1,-h,2.2,.7,'#e9e9e6',.3),
 crock:(w,h)=>[[1,.9,'#d98a4e'],[2.2,1,'#a9693a'],[3.4,.86,'#1f2023'],[4.8,.96,'#d3a06a'],[5.8,.82,'#f0ede6']].map((s,i)=>L(`M${f1(w/2+(i-2)*.5)} ${f1(-h*.3)}L${f1(s[0])} ${f1(-h*s[1]+1.4)}`,s[2],.5)+E(s[0],-h*s[1]+1.4,.85,1.4,s[2],st)).join('')+R(w*.2,-h*.42,w*.6,h*.42,'#f3f1ec',.5,st)+shade(w*.7,h*.42,w*.1),
 books:(w,h)=>R(0,-h,w*.45,h,'#6cc0b0',.1,st)+R(w*.47,-h*.92,w*.5,h*.92,'#1f3560',.1,st)+R(w*.6,-h*.8,.4,h*.4,'#c9a24a',.05),
 frame:(w,h)=>R(0,-h,w,h,'#e8e6e1',.2,st)+R(1,-h+1,w-2,h-2,'#cfcfca',.1)+R(w*.45,-h*.55,w*.5,h*.55,'#1c2228',.1,st)+R(w*.55,-h*.45,w*.28,h*.3,'#3aa0c9',.2)+D(`M${w*.35} ${f1(-h*.56)}l1 -1.4 1.1 .7 1 -1 .9 1.7Z`,'#8d5a73'),
 kettle:(w,h)=>R(.2,-.7,w-.6,.7,'#d8d2c2',.3,st)+L(`M${f1(w*.2)} ${f1(-h*.8)}Q${f1(-w*.14)} ${f1(-h*.75)} ${f1(-w*.02)} ${f1(-h*.32)}`,'#c69b63',.8)+D(`M${f1(w*.12)} -.7L${f1(w*.2)} ${f1(-h*.86)}H${f1(w*.72)}L${w} ${f1(-h*.92)}L${f1(w*.8)} ${f1(-h*.66)}L${f1(w*.86)} -.7Z`,'#efe8d5',st)+R(w*.26,-h*.94,w*.4,.7,'#efe8d5',.2,st)+R(w*.4,-h,w*.14,.7,'#c69b63',.2),
 shears:()=>L('M2.4 -.7L4.8 -1.3M2.4 -.8L4.8 -.4','#a5acb0',.35)+`<g fill="none" stroke="#a8233a" stroke-width=".45"><ellipse cx="1.1" cy="-1.1" rx="1" ry=".55"/><ellipse cx="1.2" cy="-.45" rx="1" ry=".45"/></g>`,
 cloth:(w,h,o)=>D(`M0 0Q${w*.1} ${f1(-h*1.1)} ${w*.45} ${f1(-h*.8)}Q${w*.6} ${f1(-h*.3)} ${w*.55} 0Z`,o.c,st)+R(w*.5,-h*.8,w*.5,h*.8,o.c2,.4,st)+R(w*.5,-h*.4,w*.5,.2,SH,0),
 rack:(w,h)=>L(`M0 ${-h}H${w}L${w-.7} -.3H.7Z`,'#4b5055',.35)+many(9,i=>L(`M${f1(.4+i*w/9.2)} ${-h}V-.4`,'#4b5055',.16))+L(`M.3 ${f1(-h*.5)}H${w-.3}`,'#4b5055',.16),
 ptowel:(w,h)=>R(0,-.6,w,.6,'#222',.3)+R(.3,-h*.92,w-.6,h*.87,'#fbfaf7',.4,st)+R(w/2-.4,-h,.8,h*.1,'#222',.2)+L(`M${f1(w*.7)} ${f1(-h*.88)}V-1`,SH,.25),
 fruit:()=>[0,2.3,4.6].map((x,i)=>E(x+1.2,-1.2,1.25,1.15,['#d8402a','#e2552c','#d8402a'][i],st)+D(`M${x+.6} -2.1l.6 -.4 .6 .4 -.6 .3Z`,'#4e7a35')).join(''),
 cat:()=>D('M.4 0Q0 -2 1 -2.8H3Q4 -2 3.6 0Z','#faf6ee',st)+E(2,-3.5,1.4,1.2,'#faf6ee',st)+D('M.8 -4.2L.9 -5.2 1.7 -4.6Z','#e79b45')+D('M3.2 -4.2L3.1 -5.2 2.3 -4.6Z','#2a2a2a')+E(3,-1,.5,.7,'#e79b45')+E(1.5,-3.5,.13,.18,'#222')+E(2.5,-3.5,.13,.18,'#222'),
 pers:()=>D('M0 -.6Q1.4 -2.4 2.5 -1.4Q3.8 -2.3 4.4 -.5Q3.4 .2 2.2 -.4Q1 .3 0 -.6Z','#232f4d',st)+R(4.8,-1.6,2,1.6,'#69cdb9',.4,st)+R(6.9,-.8,1.8,.8,'#c9ced1',.2,st)+R(8.6,-2.4,1.5,2.4,'#fff',.1,st),
 riser:(w,h)=>L(`M0 0V${-h}H${w}V0`,'#c9cdcf',.35)+many(10,i=>L(`M${f1(i*w/10+.5)} ${-h}v.6`,'#c9cdcf',.15)),
};
function art(id,moved){const it=ITEMS[id],a=moved&&it[2]?it[2]:it[1];const o=a[3]||{};return {w:a[1],h:a[2],b:o.b,up:o.up,svg:G[a[0]](a[1],a[2],o),id}}

// lay items on a shelf: back row, then front row, each spread over the width
function shelf(ids,x,y,w,hmax,moved){
  let out='';const all=ids.map(i=>art(i,moved));
  for(const row of [all.filter(a=>a.b),all.filter(a=>!a.b&&!a.up),all.filter(a=>a.up)]){
    if(!row.length)continue;const back=row[0].b;const sum=row.reduce((s,a)=>s+a.w,0);
    const gap=(w-sum)/(row.length+1);let cx=gap>=0?x+Math.min(gap,1.6):x;
    const over=gap<0?(w-row[row.length-1].w)/(sum-row[row.length-1].w||1):1;
    for(const a of row){const s=hmax&&a.h>hmax?hmax/a.h:1;let ax=cx,ay=y-(back?.9:0);
      if(a.up){const t=all.find(q=>q.id==='toaster');ax=t.ax+2;ay=y-t.h}
      a.ax=ax;out+=`<g class="it" data-i="${a.id}" transform="translate(${f1(ax)} ${f1(ay)})${s<1?` scale(${f1(s)})`:''}" ${back?'opacity=".93"':''}>${a.svg}</g>`;
      cx+=gap>=0?a.w+Math.min(gap,1.6):a.w*over}
  }return out}

const CAB='var(--cab)',CLN='var(--cabln)',CIN='var(--cabin)',WOOD='var(--wood)',WDK='var(--woodk)',STEEL='var(--steel)',STK='var(--steelk)';
const door=(x,y,w,h,hd)=>R(x+.15,y+.15,w-.3,h-.3,CAB,.25,`stroke="${CLN}" stroke-width=".22"`)+R(x+2,y+2,w-4,h-4,CIN,.15,`stroke="${CLN}" stroke-width=".18"`)+(hd==='L'?R(x+.9,y+h-9,.55,6.5,'#8d9398',.25):hd==='R'?R(x+w-1.45,y+h-9,.55,6.5,'#8d9398',.25):hd==='l'?R(x+.9,y+2.5,.55,6.5,'#8d9398',.25):hd==='r'?R(x+w-1.45,y+2.5,.55,6.5,'#8d9398',.25):hd==='c'?R(x+w/2-3,y+h/2-.3,6,.55,'#8d9398',.25):'');
// cabinet boxes in the flat view: id, x, y, w, h, doors
const BOX={TU:[3,6,18,36,['R']],TL:[3,43,18,46,['r']],OF:[22,6,33,18,['R','L']],U1:[57,6,12,32,['R']],U2:[69.5,6,18,32,['L']],U3:[88,6,12,32,['R']],B1:[57,58,43,30,['','r']],U4:[101,6,30,14,['R','L']],OV:[103.5,60.8,25,18.5,['o']],OD:[101,81.5,30,7,['c']],U5:[132,6,30,32,['R','L']],B2:[132,58,30,30,['l','']],S:[164,58,33,30,['r','l']],DR:[223,58,18,7.5,['c']],BC:[223,66,18,22,['l']]};
const CTR={C1:[57.5,56,42],C2:[104,51.5,25],C3:[132.5,56,30],C4:[166,56,76]};
function strip(state,open,sel){
  const M=state===AFTER;let s='';
  s+=R(0,0,163,92,'var(--wall)',0)+R(163,0,97,92,'var(--wall2)',0)+R(0,88,260,9,'var(--floor)',0)+R(0,88,260,.4,SH,0);
  s+=many(9,i=>L(`M${i*32-6} 97l9 -9`,'rgba(90,80,70,.18)',.2));
  s+=R(56.5,38,106,18,'var(--tile)',0)+many(4,k=>L(`M56.5 ${42.5+k*4.5}H162.5`,'var(--grout)',.18))+many(9,i=>many(4,k=>L(`M${62+i*11+(k%2)*5.5} ${38+k*4.5}v4.5`,'var(--grout)',.18)));
  // fridge
  s+=R(21.4,4,.6,85,CAB,0)+R(55,4,.8,85,CAB,0)+R(23,26,31,62,STEEL,.6,`stroke="${STK}" stroke-width=".3"`)+R(23,49,31,.5,STK,0)+R(50,29,1.2,18,STK,.6)+R(50,52,1.2,16,STK,.6)+R(23,86.5,31,1.5,'#2a2c2f',.2);
  s+=[['#c8202e',26,30],['#2f63b5',30.5,31],['#efc12f',36,29.5],['#fff',34,34.5,5,6],['#5b3f7a',26,36,6,4],['#e9e3d6',42,31],['#d8392f',45,35,1.6,3.2],['#3f9b57',28,43]].map(m=>R(m[1],m[2],m[3]||2.8,m[4]||2.6,m[0],.3,st)).join('');
  // stove
  s+=R(101,51.5,30,37,STEEL,.4,`stroke="${STK}" stroke-width=".25"`)+R(101,46.5,30,5.5,STEEL,.5,`stroke="${STK}" stroke-width=".25"`)+R(113,47.6,6.5,2.6,'#1b2228',.2)+R(101,51.3,30,5.7,'#17181a',.3)+many(4,i=>E(105+i*(i>1?6.4:4.4)+(i>1?2:0),54.4,.8,.8,'#3a3c40'))+R(102.5,59,27,.9,'#dde0e2',.4)+R(105,62,22,14,'#22211f',.5)+R(106,66.5,20,.3,'#6d6963',0)+R(106,71,20,.3,'#6d6963',0)+many(2,i=>L(`M${104+i*14} 51.2h9`,'#0e0f10',.7));
  // microwave
  s+=R(101,20.5,30,15.5,STEEL,.5,`stroke="${STK}" stroke-width=".25"`)+R(102,24,20.5,10,'#17191c',.6)+R(124.6,24,5.6,10,'#17191c',.4)+R(123,23.4,1,11,'#e2e5e7',.4)+many(3,i=>many(4,k=>R(125.4+i*1.5,25+k*2,.9,.7,'#4f555b',.1)));
  // dishwasher + end panel + legs
  s+=R(198,58,24,30,STEEL,.3,`stroke="${STK}" stroke-width=".25"`)+R(198,58,24,5.5,'#17181a',.3)+R(204,60.2,12,.9,'#3b3e42',.4)+R(197,58,1,30,CAB,0)+R(222,58,1,30,CAB,0);
  s+=R(163,58,1,30,CAB,0);
  // dog bowls
  s+=`<g>${R(245,79,12,1.4,'#55595e',.3)}${R(245.6,80,1,8,'#33363a',.1)}${R(255.4,80,1,8,'#33363a',.1)}${E(248.2,78.8,2.6,.9,'#c9ced1',st)}${E(253.9,78.8,2.6,.9,'#c9ced1',st)}</g>`;
  // cabinets
  for(const id in BOX){const [x,y,w,h,ds]=BOX[id];const isO=open.has(id),sh=state[id];
    s+=`<g class="cab${sel===id?' sel':''}" data-p="${id}" role="button" tabindex="0" aria-label="${PLACES[id].n}">`;
    if(!isO){let n=ds.length;if(id==='OV')s+=R(105,62,22,14,'#22211f',.5)+R(106,66.5,20,.3,'#6d6963',0)+R(106,71,20,.3,'#6d6963',0)+D('M108 75.5L113 62.5H116L111 75.5Z','rgba(255,255,255,.07)');else if(id==='OD')s+=R(x+.3,y,w-.6,h-.2,STEEL,.4,`stroke="${STK}" stroke-width=".25"`)+R(x+2,y+1.5,w-4,.9,'#dde0e2',.4);else if(id==='S')s+=door(x,y,w,6.5)+ds.map((d,i)=>door(x+i*w/n,y+6.8,w/n,h-6.8,d)).join('');else s+=ds.map((d,i)=>door(x+i*w/n,y,w/n,h,d)).join('');
      if(M&&id==='S')s+=`<g transform="translate(${x+2.2} ${y+h-4})">${G.towel(7,15)}</g>`}
    else if(id==='OV'){s+=R(x,y,w,h,'#4a4e52',.5,st)+R(x+.8,y+.8,w-1.6,h-1.6,'#2b2d30',.4);sh.forEach((ids,k)=>{const by=y+8.6+k*8.4;s+=R(x+.9,by,w-1.8,.35,'#b9bfc3',.1)+many(8,i=>R(x+2+i*2.9,by,.25,.9,'#8d9499',0))+shelf(ids,x+1.6,by,w-3.2,7.2,M)})}
    else{s+=R(x+.15,y+.15,w-.3,h-.3,CAB,.25,`stroke="${CLN}" stroke-width=".22"`)+R(x+1,y+1,w-2,h-2,WOOD,.15)+R(x+1,y+1,w-2,1,SH,0)+R(x+1,y+1,.8,h-2,SH,0);
      {const n=sh.length,u=(h-2)/n;if(id==='U4')s+=R(x+w*.47,y+h-6.6,3,4.4,'#f4f2ee',.3,st)+L(`M${x+w*.47+1.5} ${y+h-4.6}q3 -1 2.4 3`,'#3a3c40',.6);sh.forEach((ids,k)=>{const by=y+1+(k+1)*u;const tt=id==='B1'||id==='B2';
        s+=R(x+1,by-.7,w-2,.7,tt?'#c98f52':WDK,0)+(tt?R(x+1.6,by-1.7,w-3.2,1.1,'#d9a566',.5,st):'');
        if(id==='U4'&&M){const rt=['utubs','deli','tubs2'];s+=shelf(ids.filter(i=>!rt.includes(i)),x+1.6,by-.7,w*.43-1.6,u-1.2,M)+shelf(ids.filter(i=>rt.includes(i)),x+w*.59,by-.7,w*.41-1.6,u-1.2,M);return}
        s+=shelf(ids.filter(i=>i!=='towel'),x+1.6,by-.7-(tt?.5:0),w-3.2,u-(n>1?1.4:1.2),M)})
        if(id==='S'){s+=R(x+w*.52,y+1,5,9,'#33363a',.8)+R(x+w*.55,y+10,2,3,'#4b4f54',.2)
          if(M)s+=`<g transform="translate(${x-.2} ${y+h-6}) scale(.42 .8)">${G.towel(7,15)}</g>`}
        if(id==='DR')s+=R(x+1,y+h-1.6,w-2,.9,CAB,.1,st)}}
    s+=R(x,y,w,h,'transparent',.3,'class="hit"')+'</g>'}
  // counters
  const slab=(x,w)=>R(x,56,w,1.8,'var(--slab)',.25,`stroke="${CLN}" stroke-width=".18"`)+L(`M${x+w*.2} 56.7q3 .5 5 .1`,'rgba(110,110,120,.4)',.12);
  s+=slab(56.4,44.4)+slab(131.2,113);
  s+=L('M181 56V44Q181 39.5 185 39.5Q189 39.5 189 44V46.5','#b3b9bd',1.3)+R(179.8,54.8,2.6,1.2,'#a4abaf',.3)+R(172,55.7,20,.5,'#26282b',.2);
  for(const id in CTR){const [x,y,w]=CTR[id];const has=state[id][0].length;s+=`<g class="cab ctr${sel===id?' sel':''}" data-p="${id}" role="button" tabindex="0" aria-label="${PLACES[id].n}">`+R(x,id==='C4'?38:id==='C2'?46:38.5,w,y-(id==='C4'?38:id==='C2'?46:38.5),'transparent',.4,'class="hit"');
    const ids=state[id][0].filter(i=>i!=='towel');
    if(id==='C4'){const L4=ids.filter(i=>i==='soaps'||i==='foam'),rest=ids.filter(i=>!L4.includes(i));s+=shelf(L4,x,y,10,0,M)+shelf(M?rest:rest,x+(M?44:30),y,w-(M?44:30),0,M)}
    else if(id==='C1'&&M)s+=shelf(['bam','cream'],x,y,12,17,M)+shelf(ids.filter(i=>i!=='bam'&&i!=='cream'),x+15,y,w-15,17,M);
    else if(id==='C3'&&M)s+=shelf(ids.filter(i=>i!=='srack'&&i!=='rest'),x+15,y,w-13,17,M)+shelf(['srack','rest'],x-.8,y,17,17,M);
    else s+=shelf(ids,x,y,w,id==='C2'?0:17,M);
    s+='</g>'}
  if(!M&&!open.has('OV'))s+=`<g transform="translate(117.5 76)">${G.towel(10,16.5)}</g>`;
  return s}

// ---- overhead corner view -------------------------------------------------
function iso(state,sel){
  const M=state===AFTER,A=.86,B=.51,EL=.56; // east, south weights; tilt
  const P=(x,y,z)=>[x*B*1.0+(-z)*A*.98+0, (x*A+z*B)*EL-y*.84];
  const pt=(...a)=>P(...a).map(f1).join(' ');
  const poly=(ps,c,e='')=>`<path d="M${ps.map(p=>pt(...p)).join('L')}Z" fill="${c}" ${e}/>`;
  const ln=`stroke="${CLN}" stroke-width=".22" stroke-linejoin="round"`;
  // faces: E = faces east (x fixed), S = faces south (z fixed)
  const fE=(x,z0,z1,y0,y1,c,e=ln)=>poly([[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],c,e);
  const fS=(z,x0,x1,y0,y1,c,e=ln)=>poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,e);
  const top=(x0,x1,z0,z1,y,c,e=ln)=>poly([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],c,e);
  const block=(x0,x1,z0,z1,y0,y1,a,b,c)=>fE(x1,z0,z1,y0,y1,a)+fS(z1,x0,x1,y0,y1,b)+top(x0,x1,z0,z1,y1,c);
  const CS='var(--cabs)',CT='var(--cabt)';
  const dE=(x,z0,z1,y0,y1)=>fE(x,z0+.3,z1-.3,y0+.3,y1-.3,CAB)+fE(x,z0+2,z1-2,y0+2,y1-2,CIN);
  const dS=(z,x0,x1,y0,y1)=>fS(z,x0+.3,x1-.3,y0+.3,y1-.3,CS)+fS(z,x0+2,x1-2,y0+2,y1-2,CS);
  const g=(id,s)=>`<g class="cab${sel===id?' sel':''}" data-p="${id}">${s}</g>`;
  const bill=(id,x,y,z)=>{const a=art(id,M),p=P(x,y,z);return {d:x*A+z*B,s:`<g transform="translate(${f1(p[0]-a.w/2)} ${f1(p[1])})">${E(a.w/2,.1,a.w*.5,Math.max(.7,a.w*.13),SH)}${a.svg}</g>`}};
  const along=(ids,path)=>{ // path: list of points, spread by width
    const L0=[];let tot=0;for(let i=1;i<path.length;i++){const d=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);L0.push(d);tot+=d}
    const at=t=>{let q=t*tot;for(let i=0;i<L0.length;i++){if(q<=L0[i]||i===L0.length-1){const k=q/L0[i];return [path[i][0]+(path[i+1][0]-path[i][0])*k,path[i][1]+(path[i+1][1]-path[i][1])*k]}q-=L0[i]}};
    const ws=ids.map(i=>art(i,M).w),S=ws.reduce((a,b)=>a+b,0);let c=0;return ids.map((id,i)=>{const t=(c+ws[i]/2)/S;c+=ws[i];return [id,...at(t)]})};
  let s='';
  // floor and walls
  s+=top(-2,150,-2,150,0,'var(--floor)','');
  s+=many(18,i=>`<path d="M${pt(-2,0,i*8.6)}L${pt(150,0,i*8.6)}" stroke="rgba(90,80,70,.16)" stroke-width=".25"/>`);
  s+=fE(0,0,104,0,92,'var(--wall)','')+fS(0,0,150,0,92,'var(--wall2)','');
  s+=fS(0.1,0,94,36,56,'var(--tile)','')+many(4,k=>`<path d="M${pt(0,40+k*4.5,.1)}L${pt(94,40+k*4.5,.1)}" stroke="var(--grout)" stroke-width=".2"/>`);
  // base run left: west + north
  s+=g('B1',fE(24,25,34,4,34.5,CAB)+dE(24,25,34,4,34.5)+fS(24,24,34,4,34.5,CS)+dS(24,24,34,4,34.5));
  s+=g('C1',fE(25.3,25.3,34,34.5,36,'var(--slab)')+fS(25.3,25.3,34,34.5,36,'var(--slabs)')+poly([[0,36,0],[34,36,0],[34,36,25.3],[25.3,36,25.3],[25.3,36,34],[0,36,34]],'var(--slabt)',ln));
  s+=g('B2',fS(24,64,73,4,34.5,CS)+dS(24,64,73,4,34.5));
  // stove
  s+=g('OD',fS(26,34,64,3,11,'var(--steels)')) + fS(26,34,64,11,36,'var(--steels)')+g('OV',fS(26,37,61,15,28,'#22211f'))+fS(26.4,36,62,30,31.2,'#e3e6e8','');
  s+=g('C2',fS(26,34,64,31.8,36,'#17181a')+top(34,64,1,26,36.4,'#1d1e21')+[[41,8],[57,8],[41,19],[57,19]].map(b=>{const p=P(b[0],36.6,b[1]);return E(p[0],p[1],4.6,2.6,'#0d0e0f','stroke="#3b3d41" stroke-width=".5"')+E(p[0],p[1],1.6,.9,'#3b3d41')}).join('')+fS(3,34,64,36.4,42,'var(--steels)')+fS(3.1,45,53,38,41,'#1b2228',''));
  // counter right corner + peninsula top drawn later
  // backs of uppers
  const up=(id,x0,x1,z1,n,y0=54,y1=86)=>g(id,fS(z1,x0,x1,y0,y1,CS)+many(n,i=>dS(z1,x0+i*(x1-x0)/n,x0+(i+1)*(x1-x0)/n,y0,y1))+fE(x1,0,z1,y0,y1,CAB)+top(x0,x1,0,z1,y1,CT));
  let cn='';
  // counter items left
  const pos1=M?[['bam',4,29],['cream',9,31],['toaster',12,12],['knives',29,7]]:along(state.C1[0].filter(i=>i!=='cloths'&&i!=='toaster'&&!['knives','oil','disp','olid'].includes(i)),[[5,8],[7,33],[20,30],[17,19]]).concat([['toaster',12,11],['knives',30,5],['oil',31,13],['disp',32,6],['olid',26,18]]);
  let bl=pos1.map(p=>bill(p[0],p[1],36,p[2]));
  if(!M){const p=P(12,36,11);bl.push({d:12*A+11*B+.1,s:`<g transform="translate(${f1(p[0]-6)} ${f1(p[1]-12)})">${ITEMS.cloths&&art('cloths',0).svg}</g>`});
    }
  cn+=g('C1','<g>'+bl.sort((a,b)=>a.d-b.d).map(b=>b.s).join('')+'</g>');
  s+=cn;
  if(!M)s+=g('C2',['pot','wok'].map((i,k)=>bill(i,k?58:42,36.8,k?12:9).s).join(''));
  if(!M){s+=fS(27,50,60,14,31,'#eceae6',st)+many(4,i=>fS(27.05,51+i*2.3,51.8+i*2.3,14,31,'#8d9298',''))}
  // corner uppers
  s+=g('U3',fS(12,24,34,54,86,CS)+dS(12,24,34,54,86));
  s+=g('U2',poly([[12,54,24],[24,54,12],[24,86,12],[12,86,24]],CAB,ln)+poly([[13.4,56,22.6],[22.6,56,13.4],[22.6,84,13.4],[13.4,84,22.6]],CIN,ln));
  s+=g('U1',fE(12,24,34,54,86,CAB)+dE(12,24,34,54,86));
  s+=poly([[0,86,0],[34,86,0],[34,86,12],[24,86,12],[12,86,24],[12,86,34],[0,86,34]],CT,ln);
  s+=g('U4',fS(12,34,64,72,86,CS)+dS(12,34,49,72,86)+dS(12,49,64,72,86)+top(34,64,0,12,86,CT));
  s+=fS(15,34,64,56,72,'var(--steels)')+fS(15.1,36,55,58,69,'#17191c','')+fS(15.1,57.5,63,58,69,'#17191c','')+fE(64,0,15,56,72,STEEL)+top(34,64,12,15,72,STEEL);
  s+=up('U5',64,94,12,2);
  // fridge
  s+=block(0,30,35,68,0,66,'var(--steel)','var(--steels)','var(--steelt)')+fE(30.1,35,68,30,30.6,STK,'')+fE(31.2,38,39.4,34,58,STK,'')+fE(31.2,38,39.4,12,27,STK,'');
  s+=[['#c8202e',44,58],['#efc12f',50,59],['#fff',52,50,6,8],['#5b3f7a',58,52,7,5],['#2f63b5',60,60],['#3f9b57',46,48]].map(m=>fE(30.2,m[1],m[1]+(m[3]||3),m[2],m[2]+(m[4]||3),m[0],'')).join('');
  s+=g('OF',fE(24,35,68,68,86,CAB)+dE(24,35,51.5,68,86)+dE(24,51.5,68,68,86)+top(0,24,35,68,86,CT)+fS(68,0,24,66,86,CS));
  s+=g('TL',fE(24,68,86,4,47,CAB)+dE(24,68,86,4,47)+fS(86,0,24,0,47,CS,''))+g('TU',fE(24,68,86,47,86,CAB)+dE(24,68,86,48,86)+fS(86,0,24,47,86,CS,'')+top(0,24,68,86,86,CT))+`<path d="M${pt(0,0,86)}L${pt(24,0,86)}L${pt(24,86,86)}L${pt(0,86,86)}Z" fill="none" ${ln}/>`;
  // peninsula: seen from the dining side
  s+=g('BC',fS(109,75,98,0,34.5,CS))+g('S',fE(98,0,109,0,34.5,'var(--cabb)'));
  s+=g('C3',poly([[64,36,0],[100,36,0],[100,36,34],[73,36,34],[73,36,25.3],[64,36,25.3]],'var(--slabt)',ln))+g('C4',poly([[73,36,34],[100,36,34],[100,36,112],[73,36,112]],'var(--slabt)',ln)+fE(100,0,112,34.5,36,'var(--slab)')+fS(112,73,100,34.5,36,'var(--slabs)')+top(77,92,36,60,36.05,'#2a2c2f')+top(78.5,90.5,37.5,58.5,36.06,'#3a3d41',''));
  const mat=(z0,z1)=>top(75,96,z0,z1,36.1,'#1f2124','');
  if(!M)s+=mat(62,79);
  const fa=P(95,36,48),fb=P(86,36,48);
  s+=L(`M${f1(fa[0])} ${f1(fa[1])}v-11q${f1((fb[0]-fa[0])/2)} -5 ${f1(fb[0]-fa[0])} -1v3`,'#aab1b5',1.2);
  const pos3=M?[['srack',74,3],['crock',86,3],['rtongs',87,4],['rest',69,17],['cooker',81,13],['kettle',94,9],['rack',88,25]]:along(state.C3[0].filter(i=>!['srack','books','decor','rack','boards2','skillet','cloth2','shears','scale','rgl'].includes(i)),[[69,16],[80,12],[88,16]]).concat([['srack',74,3],['books',88,3],['decor',95,3],['boards2',84,25],['skillet',93,25],['rack',88,28],['shears',76,24],['cloth2',79,31]]);
  s+=g('C3',pos3.map(p=>bill(p[0],p[1],36,p[2])).sort((a,b)=>a.d-b.d).map(b=>b.s).join(''));
  const pos4=M?[['soaps',95,41],['foam',96,55],['ptowel',95,64],['fruit',93,76],['cat',95,86]]:[['soaps',95,41],['foam',96,55],['tumbler',94,61],['ptowel',97,63],['vial',93,66],['dtins',93,72],['dtreat',84,82],['fruit',87,86],['pbag2',95,84],['dpouch',97,93],['cat',88,92],['wbot',89,103],['wood',96,104],['pers',80,105]];
  s+=g('C4',pos4.map(p=>bill(p[0],p[1],36,p[2])).sort((a,b)=>a.d-b.d).map(b=>b.s).join(''));
  // dog bowls at the end
  s+=block(80,92,115,134,7,8,'#4a4e53','#3d4145','#5a5e63')+[119.5,129].map(z=>{const p=P(86,8.4,z);return E(p[0],p[1],4.3,2.4,'#c9ced1',st)+E(p[0],p[1]+.2,3.1,1.6,'#8f969a')}).join('');
  return s}
