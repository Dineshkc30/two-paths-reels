window.SUNX=760;window.MOONX=965;const PS=1.02,WK=.037,HX2=430,PX2=640,NS=7,ST=i=>2.0+i*1.35,WD=['WORK','BILLS','BAD DAY','WORRY','TIRED','NEWS','STRESS'];
const ig=(f,t)=>{let s=0;for(let u=0;u<t;u+=.02)s+=f(Math.min(u+.01,t))*Math.min(.02,t-u);return s};
const vT=t=>140*(1-.55*S(t,2,11))*(1-S(t,11,11.8)),vB=t=>140;
function packAt(o,n=0){const sx=HX2+o.lean*52*PS,sy=GR+2+(-180+(o.cr||0)+Math.abs(o.lean)*14)*PS,w=(50+11*n)*PS;return[sx-w/2-12*PS,sy+2*PS,w,(80+6*n)*PS]}
function pack(o,n,k){const[x,y,w,h]=packAt(o,n);g.beginPath();g.roundRect(x-w/2,y,w,h,12);g.fillStyle=mixc([40,58,96],[70,30,14],k);g.fill();g.save();g.clip();
 for(let i=0;i<n;i++){const c=i%3,r=Math.floor(i/3);stone2(x-w/2+w*(c+.5)/3,y+h-14-r*24,13,k)}g.restore();g.beginPath();g.roundRect(x-w/2,y,w,h,12);g.lineWidth=5;g.strokeStyle=mixc([160,190,235],[255,220,160],k);g.stroke();line([[x+w/2-6,y+8],[x+w/2+16*PS,y+30]],5,mixc([160,190,235],[255,220,160],k))}
function stone2(x,y,r,k,a=1){g.globalAlpha=a;g.beginPath();g.ellipse(x,y,r*1.15,r,0,0,7);g.fillStyle=mixc([96,110,140],[92,38,18],k);g.fill();g.lineWidth=3;g.strokeStyle=mixc([190,205,235],[255,226,170],k);g.stroke();g.globalAlpha=1}
function falling(t,o,k,cap){let n=0;for(let i=0;i<NS;i++){const b=ST(i),q=P(t,b,b+.5);const[x,y]=packAt(o,Math.min(n,cap)),ty=y+10;
 if(q>0&&q<1)stone2(x,lerp(-40,ty,q*q),14,k);const a=S(t,b-.1,b+.1)*(1-S(t,b+.9,b+1.2));if(a>0){g.globalAlpha=a;txt(WD[i],x-150,GR-290+(t-b)*10,32,'#c9d8ee',2);g.globalAlpha=1}if(q>=1)n++}return n}
function topS(t){const d=S(t,12.6,15),scr=ig(vT,t);ground(t,0,scr);let n=0;for(let i=0;i<NS;i++)if(t>ST(i)+.5)n++;
 const sit=S(t,12.2,13);let o={...walk(scr*WK),lean:.1+.075*n,cr:4*n,tilt:.1+.06*n};if(t>11)o=mixP(o,{...DEF,lean:.1+.075*n,cr:4*n,tilt:.5,hl:[-10,-80],hr:[20,-80]},S(t,11,11.8));o=mixP(o,{...SIT,lean:.35,tilt:1,hl:[36,-70],hr:[44,-66]},sit);
 const oo={...o,lean:o.lean,cr:o.cr};pack(oo,n,0);falling(t,oo,0,99);fig({...o,x:HX2,y:GR+2,s:PS,dim:d*.8,dress:1});
 let p={...walk((scr+PX2)*WK),lean:.08,tilt:-.1};if(t>11)p=mixP(p,{...DEF,tilt:-.2,hl:[-20,-92],hr:[24,-92]},S(t,11,11.8));fig({...p,x:PX2,y:GR+2,s:PS,dim:d*.8});
 dimTop(t,14.6);lab(t,0,'NEVER ASKS',RED)}
function bottom(t){const k=S(t,12.5,15.3),scr=ig(vB,t);ground(t,k,scr);
 let inP=0,ask=0,reach=0;const o={...walk(scr*WK),lean:.1,tilt:.1};for(let i=0;i<NS;i++){const b=ST(i);if(t>b+.5&&t<b+1.1)inP=1;ask=Math.max(ask,S(t,b+.45,b+.6)*(1-S(t,b+1.15,b+1.3)));reach=Math.max(reach,S(t,b+.8,b+.95)*(1-S(t,b+1.15,b+1.35)))}
 const hold=S(t,12.3,12.8);let wo=t>12.3?mixP(o,{...o,hr:[59,-100]},hold):o;pack(wo,inP,k);falling(t,wo,k,0);fig({...wo,x:HX2,y:GR+2,s:PS,k,dress:1});
 let p={...walk((scr+PX2)*WK),lean:.08,tilt:-.1};p=mixP(p,{...p,tilt:-.5,hl:[-72,-150],el:1},Math.max(reach,ask*.5));if(t>12.3)p=mixP(p,{...p,hl:[-59,-100],tilt:-.3},hold);fig({...p,x:PX2,y:GR+2,s:PS,k});
 if(hold>.95)dot((HX2+PX2)/2,GR+2-100*PS,10,k>.5?'#fff6dc':'#eef4ff');
 for(let i=0;i<NS;i++){const b=ST(i),q=P(t,b+.95,b+1.35);const[x,y]=packAt(o,1);const hx=PX2-66*PS,hy=GR+2-150*PS;if(q>0&&q<1)stone2(lerp(x,hx,sm(q)),lerp(y+20,hy,sm(q))-40*Math.sin(q*3.14),14*(1-.2*q),k);
  const h=(t-b-1.35)/1.6;if(h>0&&h<1)heartAt(hx+14*Math.sin(h*6),hy-130*h,.95,Math.sin(h*3.14));
  const a=ask*(t>b+.3&&t<b+1.4?1:0);if(a>0)pillTxt('HOW ARE YOU?',PX2+40,GR-300,32,a,'rgba(255,207,90,.95)','#2a1a05','rgba(255,190,70,.7)')}
 hearts(t,12.8,20,(HX2+PX2)/2,GR-240);burst(t,12.6,(HX2+PX2)/2,GR-260,30,260);motes(t,k);lab(t,0,'ASKS HOW SHE IS, DAILY',GOLD,540,null,k,1)}
go({title:'SAME LOVE. HEAVY DAYS.',clock:[[1.6,'MONDAY'],[ST(2),'WEEK 2'],[ST(4),'MONTH 2'],[ST(6),'MONTH 6'],[12.3,'ONE YEAR']],c1:'WORRIES GET HEAVY.',c2:'ASKING LIGHTENS THEM.',csize2:62,q:['WHO ASKS YOU HOW','YOU REALLY ARE?']});
