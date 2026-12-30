window.SUNX=930;window.MOONX=700;const IX=900,ISY=x=>{const u=cl((x-700)/400);return (1-u)**2*(SEA+34)+2*u*(1-u)*(SEA-96)+u*u*(SEA-40)};
function island(t,k){g.beginPath();g.moveTo(700,SEA+34);g.quadraticCurveTo(900,SEA-96,1100,SEA-40);g.lineTo(1100,SEA+60);g.lineTo(700,SEA+60);g.closePath();g.fillStyle=mixc([34,52,88],[120,66,50],k);g.fill();line([[700,SEA+34],[760,ISY(760)],[820,ISY(820)],[880,ISY(880)],[960,ISY(960)],[1100,SEA-40]],5,mixc([140,190,236],[255,226,170],k));
 const px=930,py=ISY(930)+4,tc=mixc([150,130,120],[92,38,18],k);line([[px,py],[px-16,py-80],[px-6,py-160]],13,tc);const lc=mixc([96,180,124],[64,118,42],k);
 for(const[a,l]of[[-2.7,95],[-2.2,80],[-1.1,85],[-.45,100],[-1.65,60]]){const ex=px-6+Math.cos(a)*l,ey=py-160+Math.sin(a)*l*.45;line([[px-6,py-160],[(px-6+ex)/2,Math.min(py-160,ey)-26],[ex,ey+34]],11,lc)}
 const fx=1010,fy=ISY(1010);line([[fx,fy],[fx,fy-120]],5,'#cfdcf2');g.beginPath();g.moveTo(fx,fy-120);g.lineTo(fx+50,fy-105+5*Math.sin(t*5));g.lineTo(fx,fy-90);g.closePath();glow('rgba(255,210,100,.9)',22);g.fillStyle='#ffd36a';g.fill();noglow()}
function hullR(){g.beginPath();g.moveTo(-135,-26);g.quadraticCurveTo(0,-14,150,-38);g.quadraticCurveTo(128,18,86,32);g.lineTo(-92,32);g.quadraticCurveTo(-126,12,-135,-26);g.closePath()}
function rboat(x,y,r,k,dim,who,mast,front){at(x,y,1,r,()=>{const wood=mixc(mixcA([170,124,80],[84,86,100],dim),[92,38,18],k);if(mast)mast(wood);who&&who();hullR();g.fillStyle='rgba(16,14,22,.95)';g.fill();hullR();g.lineWidth=10;g.lineJoin='round';g.strokeStyle=wood;glow(k>.3?'rgba(255,180,70,.7)':'rgba(190,140,80,.35)',16);g.stroke();noglow();front&&front()})}
function mastF(t,gust){return w=>{line([[-60,30],[-60,-250]],9,w);const f=lerp(.12,1,gust)+.06*Math.sin(t*2);g.beginPath();g.moveTo(-55,-244);g.quadraticCurveTo(-55+90*f,-170,-55+120*f,-60);g.lineTo(-55,-60);g.closePath();g.fillStyle=mixc([150,162,186],[236,242,255],gust);glow('rgba(190,220,255,.4)',20*gust);g.fill();noglow()}}
const SITP={cr:62,lean:.12,tilt:.3,fl:[40,0],fr:[62,0]};
function paddle(p){const pull=p<.55?sm(p/.55):1-sm((p-.55)/.45),lift=p<.55?0:Math.sin((p-.55)/.45*Math.PI);return{...SITP,lean:lerp(.38,-.05,pull),hl:[lerp(52,-6,pull),-176-8*lift],hr:[lerp(96,22,pull),-92-26*lift],el:1,er:1,lift}}
function topS(t){const k=0,d=S(t,12.6,15),gust=S(t,6.4,6.9)*(1-S(t,8,9)),x=200+44*S(t,6.5,9),y=SEA-8+wave(x,t,6,1.3)*.8,r=.03*Math.sin(t*1.6+.5);
 sky(t,0,0);seaBack(t,0,0);island(t,0);const look=.5+.5*Math.sin(t*1.1);
 const o=t<1.6?{...SITP,hl:[40,-70],hr:[54,-66]}:mixP({...SITP,hl:[40,-70],hr:[54,-66]},{...SITP,lean:.02,tilt:-.5*look+.9*gust,hl:[30,-120],hr:[-6,-120],el:-1,er:1},S(t,1.6,2));
 rboat(x,y,r,0,d*.8,()=>fig({...o,x:30,y:22,s:.78,dim:d*.8}),mastF(t,gust));
 if(gust>.05)for(let i=0;i<5;i++){const q=(t*1.3+i/5)%1;g.globalAlpha=gust*(1-q)*.8;line([[40+q*500,120+i*40],[120+q*500,120+i*40]],4,'#bfe0ff')}g.globalAlpha=1;
 if(t>2&&t<12.4&&gust<.1)for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;g.globalAlpha=(1-q)*.8;txt('z',x+70+i*16,y-150-60*q,30+i*6,'#9fc4ea',0)}g.globalAlpha=1;
 seaFront(t,0,0);dimTop(t,14.6);lab(t,0,'WAITS FOR THE WIND',RED)}
function bottom(t){const k=S(t,12.5,15.3),on=t>1.6&&t<12.25,T=t-1.6,ph=on?T/1.05:0,p=ph%1,base=200+400*S(t,1.6,12.25),surge=on?10*Math.sin(p*Math.PI*2-1):0,x=base+surge,y=SEA-8+wave(x,t,6,1.3)*.8,r=.03*Math.sin(t*1.6+.5);
 sky(t,k,0);seaBack(t,k,0);island(t,k);const jump=S(t,12.3,12.9),P0=paddle(p);
 let o=t<1.6?{...SITP,hl:[40,-70],hr:[54,-66]}:P0;if(t<2)o=mixP({...SITP,hl:[40,-70],hr:[54,-66]},P0,S(t,1.6,2));
 let PA=null;const hold=(A,B)=>{PA=[A,B]};
 const front=()=>{if(!PA||t<1.7||jump>.02)return;const[A,B]=PA;at(30,22,.78,0,()=>{const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,ex=B[0]+dx/L*125,ey=B[1]+dy/L*125;line([[A[0]-dx/L*14,A[1]-dy/L*14],[ex,ey]],8,'#d9a56a');line([[ex-dx/L*8,ey-dy/L*8],[ex+dx/L*34,ey+dy/L*34]],22,'#e8b878');dot(A[0],A[1],9,'#eef4ff');dot(B[0],B[1],9,'#eef4ff');
  if(on&&p<.55)for(let i=0;i<5;i++){const q=(p*2.5+i/5)%1;g.globalAlpha=.75*(1-q);dot(ex+20-50*q,28-30*Math.sin(q*3)+i*3,7*(1-q)+2,mixc([200,235,255],[255,232,170],k))}g.globalAlpha=1})};
 rboat(x,y,r,k,0,()=>{if(jump<.02)fig({...o,x:30,y:22,s:.78,k,hold})},mastF(t,0),front);
 if(on)for(let i=0;i<8;i++){const q=(t*1.4+i/8)%1;g.globalAlpha=(1-q)*.6;dot(x-150-q*140,SEA+20+rnd(i)*10,6*(1-q),mixc([200,235,255],[255,232,170],k))}g.globalAlpha=1;
 if(jump>.02){const jx=lerp(x+30,790,jump),jy=lerp(y+22,ISY(790)+2,jump)-120*Math.sin(jump*Math.PI);let q=jump<1?{...walk(t*8),lean:.3}:cheer(t);fig({...q,x:jx,y:jy,s:.78,k})}
 burst(t,12.9,860,ISY(860)-200,30,260);seaFront(t,k,0);motes(t,k);lab(t,0,'PADDLES EVERY DAY',GOLD,540,null,k,1)}
go({title:'SAME ISLAND. NO WIND.',clock:[[1.6,'DAY 1'],[3.7,'DAY 5'],[5.8,'DAY 10'],[7.9,'DAY 15'],[10,'DAY 20'],[12.4,'DAY 30']],c1:'MOTIVATION IS WIND.',csize:64,c2:'DISCIPLINE IS A PADDLE.',csize2:58,q:['ARE YOU WAITING','FOR THE WIND?']});
