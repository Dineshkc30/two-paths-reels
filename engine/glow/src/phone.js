window.SUNX=720;window.MOONX=150;const FX=300,FS=.92,PRICE=1000,UP=[5.2,8.8],STX=[450,590],JX=760,DX=770,SPENT=t=>PRICE*(1+UP.filter(u=>t>=u+.6).length),KEPT=t=>PRICE*UP.filter(u=>t>=u+.6).length;
const LOOK={...DEF,hr:[44,-150],hl:[-20,-92],er:-1,tilt:.45,lean:.04};
const handP=(x,t)=>[x+44*FS,GR+2-(150+3*Math.sin(t*5))*FS];
function phone(x,y,k,nw=0,a=1,r=0){g.globalAlpha=a;at(x,y,1,r,()=>{g.beginPath();g.roundRect(-16,-28,32,56,7);g.fillStyle=mixc([40,52,84],[60,30,20],k);g.fill();g.lineWidth=3;g.strokeStyle=mixc([200,220,250],[255,226,170],k);g.stroke();glow(nw?'rgba(140,220,255,1)':'rgba(120,170,230,.6)',nw?24:10);g.fillStyle=nw?'#9fe4ff':'#6f9fd6';g.fillRect(-11,-21,22,40);noglow()});g.globalAlpha=1}
function disc(x,y,a=1){g.globalAlpha=a;glow('rgba(255,200,80,.7)',10);g.beginPath();g.ellipse(x,y,26,8,0,0,7);g.fillStyle='#ffcf5a';g.fill();noglow();g.lineWidth=2;g.strokeStyle='#a8700f';g.stroke();g.globalAlpha=1}
function stack(x,y,a=1){for(let i=0;i<10;i++)disc(x,y-i*10,a);coinAt(x,y-118,20,a);g.globalAlpha=a;txt('£1,000',x,y-160,24,'#ffe3a8',0);g.globalAlpha=1}
function drawer(k,n){const c=mixc([60,78,118],[92,38,18],k);g.fillStyle=c;g.fillRect(DX-70,GR-64,140,64);line([[DX-70,GR-64],[DX+70,GR-64]],5,mixc([170,200,240],[255,226,170],k));const A0=g.globalAlpha;g.globalAlpha=.9*A0;txt('OLD PHONES',DX,GR-32,20,'#c9d8ee',1);g.globalAlpha=A0;for(let i=0;i<n;i++)phone(DX-30+i*34,GR-80,k,0,1,.5-i*.6)}
function jar(k,n,glo){const c=mixc([170,200,240],[255,226,170],k);if(glo)glow('rgba(255,200,80,.9)',30*glo);g.beginPath();g.roundRect(JX-75,GR-170,150,170,18);g.fillStyle='rgba(120,160,220,.12)';g.fill();g.lineWidth=5;g.strokeStyle=c;g.stroke();noglow();line([[JX-52,GR-176],[JX+52,GR-176]],9,c);for(let i=0;i<n;i++)for(let j=0;j<10;j++)disc(JX-30+i*60,GR-14-j*10)}
function fly(t,u,i,x0,x1,y1,arc){const q=S(t,u,u+.6);if(q<=0||q>=1)return false;for(let j=0;j<10;j++)disc(lerp(x0,x1,q),lerp(GR-16-j*10,y1-j*10,q)-arc*Math.sin(q*3.14),q>.85&&x1>1000?1-(q-.85)/.15:1);return true}
function topS(t){ground(t,0);const d=S(t,12.6,15);let n=0;UP.forEach((u,i)=>{if(t>=u+.6)n++});g.globalAlpha=S(t,1.6,2);drawer(0,n);g.globalAlpha=1;
 STX.forEach((x,i)=>{const u=UP[i];if(t<u)stack(x,GR-16);else fly(t,u,i,x,1160,GR-120,60)});
 let o=t<1.6?LOOK:{...LOOK,hr:[44,-150+3*Math.sin(t*5)]};if(t>12.3)o=mixP(o,{...LOOK,tilt:.9,lean:.12,hr:[40,-120]},S(t,12.3,13));fig({...o,x:FX,y:GR+2,s:FS,dim:d*.8});
 const[hx,hy]=handP(FX,t);let cur=true;UP.forEach(u=>{const q=S(t,u+.3,u+.9);if(q>0&&q<1){cur=false;phone(lerp(hx,DX,q),lerp(hy,GR-80,q)-140*Math.sin(q*3.14),0,0,1,q*6)}});
 const nw=UP.some(u=>t>u+.2&&t<u+2.2);phone(hx,hy,0,nw?1:0);UP.forEach(u=>{burst(t,u+.2,hx,hy,16,90,['#9fe4ff','#fff'],.6);const e=S(t,u+.2,u+.4)*(1-S(t,u+1.8,u+2.1));if(e>0)pillTxt('NEW PHONE!',FX+150,GR-250,30,e,'rgba(120,200,255,.95)','#06203a','rgba(120,200,255,.7)')});
 dimTop(t,14.6);lab(t,0,'NEW PHONE EVERY YEAR',RED,540,t<1.6?null:gbp(SPENT(t))+' spent')}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);let n=0;UP.forEach(u=>{if(t>=u+.6)n++});g.globalAlpha=S(t,1.6,2);jar(k,n,S(t,12.3,12.8));g.globalAlpha=1;
 STX.forEach((x,i)=>{const u=UP[i];if(t<u)stack(x,GR-16);else fly(t,u,i,x,JX-30+i*60,GR-14,90)});
 let o=t<1.6?LOOK:{...LOOK,hr:[44,-150+3*Math.sin(t*5)]};UP.forEach(u=>{o=mixP(o,{...LOOK,tilt:-.2,hr:[50,-160],hl:[66,-150],el:-1},S(t,u-.1,u+.2)*(1-S(t,u+1.3,u+1.7)))});if(t>12.3)o=mixP(o,cheer(t),S(t,12.3,12.8));fig({...o,x:FX,y:GR+2,s:FS,k});
 const[hx,hy]=handP(FX,t);if(t<12.3)phone(hx,hy,k,0);
 UP.forEach(u=>{const e=S(t,u,u+.2)*(1-S(t,u+1.6,u+1.9));if(e>0)pillTxt('STILL WORKS',FX+150,GR-250,30,e,'rgba(255,207,90,.95)','#2a1a05','rgba(255,190,70,.7)')});
 const w=S(t,13,13.4);if(w>0)pillTxt('= A WEEK AWAY',JX,GR-240,30,pop(t,13),'rgba(255,207,90,.95)','#2a1a05','rgba(255,190,70,.8)');
 burst(t,12.4,JX,GR-120,30,240);motes(t,k);lab(t,0,'KEEPS THE SAME PHONE',GOLD,540,t<1.6?null:gbp(KEPT(t))+' kept',k,1)}
go({title:'SAME £1,000 PHONE.',size:62,clock:[[1.6,'YEAR 1'],[5.2,'YEAR 2'],[8.8,'YEAR 3'],[12.3,'3 YEARS LATER']],c1:'OLD PHONE STILL WORKS.',csize:58,c2:'£2,000 STILL YOURS.',csize2:66,q:['HOW OLD IS','YOUR PHONE?'],note:'Example: £1,000 phone, no trade-in. Not financial advice.'});
