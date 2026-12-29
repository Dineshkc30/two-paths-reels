window.SUNX=200;window.MOONX=-200;const R24=1.24**(1/12)-1;function bals(P){let b=2000,h=[2000],paid=0;while(b>.005){b*=1+R24;const p=Math.min(P,b);b-=p;paid+=p;h.push(b)}return{h,paid,n:h.length-1}}
const A50=bals(50),A100=bals(100),MT=t=>1+25*P(t,1.6,12.4),balAt=(A,t)=>{const m=t<1.6?0:MT(t),i=Math.min(Math.floor(m),A.n),f=m-i;return i>=A.n?0:lerp(A.h[i],A.h[i+1]??0,f)};
const E0=[110,GR],E1=[930,GR-230],ANG=Math.atan2(E1[1]-E0[1],E1[0]-E0[0]);const ep=f=>[lerp(E0[0],E1[0],f),lerp(E0[1],E1[1],f)];
function esc(t,k,run){const c=mixc([88,110,160],[214,140,90],k),dx=E1[0]-E0[0],dy=E1[1]-E0[1],L=Math.hypot(dx,dy);
 g.beginPath();g.moveTo(E0[0]-20,GR);g.lineTo(E1[0],E1[1]);g.lineTo(E1[0]+150,E1[1]);g.lineTo(E1[0]+150,GR);g.closePath();g.fillStyle=mixc([26,38,70],[120,66,50],k);g.fill();
 line([[E0[0]-20,GR],[E1[0],E1[1]],[1100,E1[1]]],8,c);
 g.save();g.beginPath();g.moveTo(E0[0]-20,GR);g.lineTo(E1[0],E1[1]);g.lineTo(E1[0],E1[1]+40);g.lineTo(E0[0]-20,GR+40);g.closePath();g.clip();
 const off=(run*60)%46;for(let s=-46;s<L+46;s+=46){const q=(s-off)/L,[x,y]=ep(q);line([[x,y],[x+20,y],[x+20,y+16]],4,mixc([150,190,240],[255,220,160],k))}g.restore();
 line([[E0[0]-10,GR-118],[E1[0]+10,E1[1]-118],[E1[0]+60,E1[1]-118]],6,mixc([120,150,200],[255,206,140],k));
 at(lerp(E0[0],E1[0],.55),lerp(E0[1],E1[1],.55)+52,1,ANG,()=>{g.globalAlpha=.85;txt('24% INTEREST',0,0,26,mixc([255,150,130],[255,236,200],k),2);g.globalAlpha=1});
 const fx=E1[0]+90,fy=E1[1];line([[fx,fy],[fx,fy-120]],5,'#cfdcf2');g.beginPath();g.moveTo(fx,fy-120);g.lineTo(fx+56,fy-104);g.lineTo(fx,fy-88);g.closePath();glow('rgba(255,210,100,.9)',20);g.fillStyle='#ffd36a';g.fill();noglow();txt('£0',fx+22,fy-104,18,'#5a3a08',0)}
function climber(t,A,k,dim,rate,top){const b=balAt(A,t),f=1-b/2000,[x,y]=ep(.04+.86*f),mv=t>1.6&&b>0;let o=mv?{...walk(t*rate,30),lean:.25}:{};
 if(!mv&&t>2&&!top)o=mixP({},cheer(t),S(t,12.4,12.9));if(top&&t>12.4)o=mixP(o,{hl:[-20,-96],hr:[46,-216],er:-1,tilt:.6},S(t,12.4,13));fig({...o,x,y:y+2,s:.8,k,dim});return b}
function topS(t){ground(t,0);esc(t,0,t);const d=S(t,12.6,15),b=climber(t,A50,0,d*.8,7,1);dimTop(t,14.6);lab(t,0,'PAYS £50 A MONTH',RED,290,gbp(b));g.globalAlpha=S(t,12.4,13);txt('6 YEARS · £3,586 PAID',290,162,27,'#dcecff',0);g.globalAlpha=1}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);esc(t,k,t);const b=climber(t,A100,k,0,11,0);burst(t,12.4,E1[0]+40,E1[1]-120,30,260);motes(t,k);lab(t,0,'PAYS £100 A MONTH',GOLD,290,b<1&&t>12?'PAID OFF':gbp(b),k,1);g.globalAlpha=S(t,12.4,13);txt('26 MONTHS · £2,505 PAID',290,162,27,'#fff3d6',0);g.globalAlpha=1}
window.INFO={n50:A50.n,p50:A50.paid,n100:A100.n,p100:A100.paid,b26:A50.h[26]};
go({title:'SAME £2,000 CARD.',clock:[...Array(26)].map((_,i)=>[1.6+i/25*10.8,'MONTH '+(i+1)]),c1:'INTEREST PULLS YOU DOWN.',csize:56,c2:'CLIMB FASTER.',csize2:76,q:['DO YOU PAY MORE','THAN YOU HAVE TO?'],note:'Example: £2,000 at 24% APR. Not financial advice.'});
