// Dessins animés : présentation du premier lancement et personnage de l'accueil.
window.IB=(()=>{'use strict';
const cl=x=>Math.max(0,Math.min(1,x)),e=(t,a,d=.5)=>1-(1-cl((t-a)/d))**4,io=(t,a,d)=>{const x=cl((t-a)/d);return x*x*(3-2*x)},pop=(t,x,d=.5)=>{const p=cl((t-x)/d);return p<=0?0:p<1?1+2.2*(p-1)**3+1.2*(p-1)**2:1};
const SK='#9a6240',SD='#7f4d30',BL='#2f5bd7',DK='#101418',CO='#ff6b4a',HR='#1b1412';
const ln=(p,w,c)=>`<polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ci=(x,y,r,c,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`,re=(x,y,w,h,rx,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${o}/>`,pa=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,tx=(x,y,z,c,v,o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" ${o}>${v}</text>`;
const G=(x,y,k,h,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${h}</g>`;
const rd=a=>a*Math.PI/180;
function man(t,o){const {mood=1,L=[12,8],R=[-12,-8],walk=0,sit=0,prop='',propL='',look=0,shirt=CO}=o,br=Math.sin(t*3)*3,dy=(sit?95:0)+br+(walk?Math.abs(Math.sin(t*9))*-10:0);
 const arm=(x,a,w=44)=>{const s=[x,-452],e=[s[0]+Math.sin(rd(a[0]))*105,s[1]+Math.cos(rd(a[0]))*105],h=[e[0]+Math.sin(rd(a[0]+a[1]))*105,e[1]+Math.cos(rd(a[0]+a[1]))*105];return[ln([s,e,h],w,SK)+ln([s,[s[0]+(e[0]-s[0])*.72,s[1]+(e[1]-s[1])*.72]],w+14,shirt)+ci(h[0],h[1],27,SK),h]};
 let legs='';if(sit)legs=[-1,1].map(d=>ln([[d*38,-160],[d*66,-150],[d*70,-20]],62,BL)+re(d*70-34+(d<0?-14:0),-26,82,32,16,'#fff')).join('');
 else legs=[-1,1].map(d=>{const a=walk?Math.sin(t*9)*28*d*walk:0,k=[d*34+Math.sin(rd(a))*120,-250+Math.cos(rd(a))*120],b=a-(walk?Math.max(0,-Math.cos(t*9)*d)*38*walk:0),f=[k[0]+Math.sin(rd(b))*112,k[1]+Math.cos(rd(b))*112];return ln([[d*34,-250],k,f],60,BL)+re(f[0]-32,f[1]-6,86,34,17,'#fff')}).join('');
 const [al,hl]=arm(-78,L),[ar,hr]=arm(78,R),bl=(t%2.7)<.12?.1:1,m=mood>0?`M-26 26Q0 ${26+26*mood} 26 26`:`M-24 40Q0 ${40+24*mood} 24 40`;
 return legs+`<g transform="translate(0 ${dy})">`+pa('M-104-440Q-100-486-50-490L50-490Q100-486 104-440L92-240Q0-216-92-240Z',shirt)+pa('M30-490Q100-486 104-440L92-240Q66-230 40-227Q70-360 30-490Z',DK,'opacity=".1"')
 +ln([[0,-500],[0,-480]],52,SD)+`<g transform="translate(${look*4} -575) rotate(${mood<0?6:Math.sin(t*2)*2})">`+ci(-76,6,17,SK)+ci(76,6,17,SK)+re(-74,-84,148,168,70,SK)+pa('M-78-10Q-92-112 0-112Q92-112 78-10Q66-52 40-56Q-10-62-44-52Q-70-46-78-10Z',HR)
 +[-1,1].map(d=>`<ellipse cx="${d*30+look*8}" cy="0" rx="8" ry="${11*bl}" fill="${DK}"/>`+ln([[d*44+look*8,mood<0?-22:-28],[d*18+look*8,mood<0?-34:-30]],7,HR)).join('')+`<path d="${m}" fill="none" stroke="${DK}" stroke-width="7" stroke-linecap="round" transform="translate(${look*8} 0)"/></g>`
 +(propL?G(hl[0],hl[1],1,propL):'')+al+(prop?G(hr[0],hr[1],1,prop):'')+ar+'</g>'}
const cup=re(-24,-70,48,64,8,'#fff')+re(-24,-48,48,24,0,SD)+re(-28,-80,56,14,6,DK);
const bag=re(-52,30,104,120,8,'#fff')+`<path d="M-24 34V8Q0-20 24 8V34" fill="none" stroke="${DK}" stroke-width="7"/>`+tx(0,108,42,CO,'−50','text-anchor="middle"');
const phn=re(-26,-62,52,96,10,DK)+re(-20,-54,40,76,4,'#ffd84a');
const box=(w,h)=>re(-w/2,-h,w,h,8,'#d9a066')+re(-14,-h,28,h,0,'#f1cf9c')+re(w/2-22,-h,22,h,8,DK,'opacity=".12"');
const note=re(-52,-28,104,56,8,'#4caf6a')+ci(0,0,17,'#c9efd3')+re(-42,-19,12,38,3,'#c9efd3')+re(30,-19,12,38,3,'#c9efd3');
const pill=(x,y,a,b,p)=>G(x,y,p,re(-225,-52,450,104,52,DK)+tx(-185,17,46,'#fff',a)+tx(190,17,46,'#ffd84a',b,'text-anchor="end"'));
const cafe=re(-190,-300,380,300,0,'#fff')+re(-210,-330,420,40,8,SD)+re(-190,-620,18,300,0,DK)+re(172,-620,18,300,0,DK)+[0,1,2,3,4,5].map(i=>pa(`M${-222+i*74}-640h74v90q-37 40-74 0Z`,i%2?'#fff':CO)).join('')+tx(0,-130,84,DK,'CAFÉ','text-anchor="middle"')+G(90,-330,1.1,cup);
const scoot=t=>G(0,Math.sin(t*30)*2,1,ci(-130,-52,52,DK)+ci(-130,-52,22,'#fff')+ci(150,-52,52,DK)+ci(150,-52,22,'#fff')+pa('M-190-110Q-180-200-90-190L30-180L50-90L100-90L130-300L165-300L175-100Q160-120 110-70L-60-70Q-120-140-190-110Z',BL)+re(-190,-370,180,170,14,CO)+tx(-100,-268,44,'#fff','MIAM','text-anchor="middle"')+ln([[110,-320],[170,-330]],16,DK)+ci(176,-230,18,'#fff'));
const shop=re(-260,-700,520,700,0,'#fff')+re(-260,-700,520,120,0,DK)+tx(0,-614,72,'#ffd84a','PROMO','text-anchor="middle"')+re(-220,-530,280,400,8,'#bfe0ff')+re(100,-530,130,530,8,BL)+ci(122,-260,10,'#fff')+pa('M-160-440L-120-470Q-80-440-40-470L0-440L-20-380L-40-392V-230H-120V-392L-140-380Z',CO)+G(-80,-180,1,re(-90,-40,180,76,10,'#ffd84a')+tx(0,18,58,DK,'−50 %','text-anchor="middle"'));
const lamp=re(-8,-640,16,640,0,DK)+re(-8,-640,110,16,8,DK)+pa('M60-624h70l20 44h-110Z',DK);
const tree=re(-14,-260,28,260,0,SD)+ci(0,-350,130,'#4caf6a')+ci(-70,-290,80,'#43a05f');
const finger=re(0,0,0,0,0,SK)+ln([[230,330],[520,900]],150,SK)+ln([[330,540],[560,980]],176,CO)+re(70,120,210,230,90,SK)+ln([[6,10],[120,190]],50,SK)+[0,1,2].map(i=>ln([[128+i*44,150-i*4],[118+i*44,212]],46,i%2?SK:'#a66b47')).join('')+ln([[90,260],[52,200]],48,'#a66b47')+ci(4,8,13,'#d8a488');
const pencil=ln([[14,-18],[170,-214]],30,CO)+pa('M0 0L4-34L30-13Z','#f1cf9c')+pa('M0 0L2-14L12-6Z',DK);
const ground=c=>re(0,1500,1080,420,0,c);
// Chaque scène reçoit le temps en secondes et rend un dessin de 1080 par 1080, le sol à y = 940.
const street=t0=>{const t=t0%7.5,w=[.3,1.7,3.1],end=4.5;let v=56,x=0,mv=0;[3,18,35].forEach((a,i)=>v-=a*io(t,w[i]+.35,.4));
 [[1,.65],[2.35,.7],[3.9,.75]].forEach(([a,d])=>{x+=900*io(t,a,d);if(t>a&&t<a+d)mv=Math.sin(Math.PI*(t-a)/d)});const sad=t>end+.2;
 const far=[100,520,980,1500,2000,2500,3000].map((q,i)=>G(q-x*.35,940,.8+(i%3)*.15,re(-150,-520-(i%2)*120,300,640,0,'#f3c42f'))).join('');
 const wal=G(0,16,1,pa('M-70-10L0 24L70-10V46Q0 84-70 46Z',SD)+pa('M-70-10L0 24V72Q-40 66-70 46Z','#6a3f26'));
 return far+re(0,940,1080,140,0,DK)+G(-x,940,1,G(740,0,.92,cafe)+G(1240,0,.8,tree)+G(1640,0,1.2,scoot(t))+G(2130,0,1,lamp)+G(2560,0,.95,shop)+G(3080,0,.8,tree)+G(3420,0,1,lamp))
 +G(290,944,1.02,man(t,sad?{mood:-1,L:[-25,-80],R:[25,80],prop:wal}:{mood:1,walk:mv,look:1,L:[-20-30*mv*Math.sin(t*9),20],R:[60,40],prop:t>w[0]+.4?cup:''}))
 +[0,1,2].map(i=>{const p=cl((t-w[i]-.25)/.6);return p>0&&p<1?G(360+300*p,570-240*Math.sin(p*Math.PI),1.1,note,p*200):''}).join('')
 +G(800,110,1,re(-230,-80,460,160,44,DK)+tx(0,40,116,'#ffd84a',Math.round(v)+' €','text-anchor="middle" letter-spacing="-4"'))};
const daily=t0=>{const t=t0%7,d=Math.min(11,Math.floor(Math.max(0,t-1)/.42)),val=[48,48,51,47,46,49,48,50,47,48,49,48][d];
 return re(90,60,900,400,56,DK)+tx(150,160,50,'#fff','Aujourd\'hui, tu peux dépenser')+tx(142,410,250,'#ffd84a',val+' €','letter-spacing="-10"')
 +Array.from({length:12},(_,i)=>{const p=pop(t0,.2+i*.05,.35),on=i===d,past=i<d,pay=i===11;return p?G(165+(i%6)*150,540+Math.floor(i/6)*150,p*(on?1.1+Math.sin(t*8)*.03:1),re(-64,-66,128,132,22,pay?CO:on?DK:past?'#e9bf2c':'#fff')+(pay?tx(0,14,38,'#fff','PAIE','text-anchor="middle"'):tx(0,22,60,on?'#ffd84a':past?'#a8841a':DK,i+1,'text-anchor="middle"'))):''}).join('')+G(540,1062,.42,man(t0,{mood:1,L:[-150,-12+Math.sin(t0*7)*14],R:[-24,-60],prop:phn}))};
const stairs=t0=>{const t=t0%8,u1=4,u=cl((t-.4)/(u1-.4))*5,i=Math.min(4,Math.floor(u)),f=u-i,mv=u<5,q=mv?io(f,.25,.6):1,pos=i+q,x=130+pos*160,y=940-pos*112-(mv?Math.sin(q*Math.PI)*80:Math.abs(Math.sin((t-u1)*7))*46),win=t>u1;
 const conf=!win?'':Array.from({length:46},(_,k)=>{const s=t-u1-(k%9)*.05;if(s<0)return'';const yy=-40+s*(320+(k*53)%300)+s*s*90;return yy>1100?'':G((k*97)%1080+Math.sin(s*4+k)*40,yy,1,re(-9,-15,18,30,3,['#ffd84a',DK,CO,BL,'#fff'][k%5]),s*300+k*40)}).join('');
 return[0,1].map(c=>G((c*620+t0*30)%1500-150,150+c*150,1.1,re(-110,-26,220,60,30,'#fff')+ci(-30,-30,48,'#fff')+ci(40,-22,38,'#fff'))).join('')+re(0,940,1080,140,0,'#2f9e57')+[1,2,3,4,5].map(c=>re(50+c*160,940-c*112,c===5?400:160,c*112+2,0,c<=pos+.05?'#ffd84a':'#fff')+tx(130+c*160,940-c*112+72,42,DK,c*20+' %','text-anchor="middle"')).join('')+re(1016,60,12,322,4,DK)+pa(`M1016 60L${890+Math.sin(t*6)*10} 105L1016 152Z`,CO)+G(x,y,.58,man(t,win?{mood:1.2,L:[-150,-12],R:[150,12]}:{mood:1,look:1,L:[-34,30],R:[34,40]}))+conf};
return{man,G,phn,scenes:[street,daily,stairs]}})();
