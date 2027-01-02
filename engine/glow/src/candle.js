window.SUNX=905;window.MOONX=940;const TB=GR-112,FX=300,FS=.92,CX=600,CY=TB-44,L0=300,STK=760,PR_T=2.3,PR_B=1.55,OUT_T=7.6;
const lenT=t=>L0*(1-P(t,1.6,OUT_T)),lenB=t=>L0*(1-.6*P(t,1.6,12.4));
function room(t,k){const G=g.createLinearGradient(0,0,0,GR);G.addColorStop(0,mixc([8,12,28],[74,34,34],k));G.addColorStop(1,mixc([22,34,66],[176,96,58],k));g.fillStyle=G;g.fillRect(0,0,1080,PH);
 g.save();g.beginPath();g.rect(820,96,170,190);g.clip();const W=g.createLinearGradient(0,96,0,286);W.addColorStop(0,mixc([10,18,44],[255,170,80],k));W.addColorStop(1,mixc([30,54,100],[255,232,150],k));g.fillStyle=W;g.fillRect(820,96,170,190);g.globalAlpha=1-k;dot(940,150,20,'#e9f1ff');for(let i=0;i<9;i++)dot(825+rnd(i)*160,100+rnd(i+5)*180,2,'#fff');g.globalAlpha=k;glow('rgba(255,220,120,1)',40);dot(905,lerp(320,220,k),40,'#fff3c4');noglow();g.restore();g.globalAlpha=1;
 const fc=mixc([60,80,124],[92,38,18],k);g.lineWidth=9;g.strokeStyle=fc;g.strokeRect(820,96,170,190);line([[905,96],[905,286]],6,fc);line([[820,191],[990,191]],6,fc);
 const F=g.createLinearGradient(0,GR,0,PH);F.addColorStop(0,mixc([44,58,96],[150,82,56],k));F.addColorStop(1,mixc([14,20,40],[70,36,34],k));g.fillStyle=F;g.fillRect(0,GR,1080,100);line([[0,GR],[1080,GR]],4,mixc([110,146,200],[255,206,140],k))}
function chair(x,c){line([[x-26,GR-134],[x-26,GR]],8,c);line([[x-28,GR-50],[x+26,GR-50]],9,c);line([[x+24,GR-50],[x+24,GR]],8,c)}
function desk(k){const c=mixc([112,130,170],[92,38,18],k);line([[395,TB],[395,GR]],11,c);line([[805,TB],[805,GR]],11,c);line([[375,TB],[825,TB]],15,c);
 for(const x of[CX-120,CX+120])line([[x-14,TB-8],[x,CY+12],[x+14,TB-8]],6,mixc([150,170,210],[92,38,18],k))}
function light(x,y,r,a){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';const R=g.createRadialGradient(x,y,4,x,y,r);R.addColorStop(0,`rgba(255,200,110,${.5*a})`);R.addColorStop(1,'rgba(255,150,50,0)');g.fillStyle=R;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function flame(t,x,y,s,seed){if(s<=0)return;const f=1+.14*Math.sin(t*13+seed)+.08*Math.sin(t*29+seed*2);glow('rgba(255,180,70,1)',40*s);g.beginPath();g.ellipse(x,y-16*s*f,9*s,20*s*f,0,0,7);g.fillStyle='#ffd36a';g.fill();g.beginPath();g.ellipse(x,y-11*s,4*s,9*s,0,0,7);g.fillStyle='#fff6dc';g.fill();noglow()}
function candle(a,b,k){if(b-a<1)return;g.beginPath();g.roundRect(a,CY-15,b-a,30,9);g.fillStyle=mixc([238,232,214],[255,240,214],k);glow('rgba(255,230,190,.5)',12);g.fill();noglow()}
function smoke(t,x,a0){for(let i=0;i<5;i++){const q=((t-a0)*.5+i/5)%1;if(t<a0)return;g.globalAlpha=.45*(1-q)*S(t,a0,a0+.4);dot(x+14*Math.sin(q*6+i),CY-20-q*150,5+q*10,'#8896b4')}g.globalAlpha=1}
function pages(t,n,k,rate,start){for(let i=0;i<n;i++){g.fillStyle=k>.3?'#fff0cc':'#dfe8f7';g.fillRect(STK-34,TB-12-i*6,68,4)}
 const q=((t-start)*rate)%1;if(t>start&&n<99&&q<.6){const p=q/.6;g.globalAlpha=1-S(p,.85,1);g.fillStyle='#fff';g.save();g.translate(lerp(FX+60,STK,p),lerp(TB-14,TB-14-n*6,p)-70*Math.sin(p*3.14));g.rotate(p*.5);g.fillRect(-22,-16,44,32);g.restore();g.globalAlpha=1}}
const WRITE=(t,sp)=>({...CHAIR,hl:[52+8*Math.sin(t*sp),-112+4*Math.cos(t*sp)],hr:[70+10*Math.sin(t*sp+1.5),-114],tilt:.55,lean:.18});
function topS(t){room(t,0);chair(FX-6,'#46587f');desk(0);const L=lenT(t),a=CX-L/2,b=CX+L/2,on=t>=1.6&&L>1,d=S(t,12.6,15);
 light(CX,CY,lerp(560,420,P(t,1.6,OUT_T)),on?1.3:0);candle(a,b,0);if(on){flame(t,a,CY,1.1,0);flame(t,b,CY,1.1,3);burst(t,1.6,a,CY-20,10,70,['#ffd36a','#fff'],.5);burst(t,1.6,b,CY-20,10,70,['#ffd36a','#fff'],.5)}if(!on&&t>1.6){for(let i=0;i<6;i++)dot(CX-30+i*12,TB-10,5,'#c9cfdc');smoke(t,CX,OUT_T)}
 const n=Math.min(Math.floor(Math.max(0,t-1.6)*PR_T),Math.floor((OUT_T-1.6)*PR_T));pages(t,n,0,PR_T,t<OUT_T?1.6:999);
 let o=t<1.6?{...CHAIR,hl:[52,-112],hr:[64,-112],tilt:.3}:WRITE(t,16);if(t>OUT_T)o=mixP(o,{...CHAIR,lean:.62,tilt:1.2,cr:44,hl:[96,-96],hr:[110,-98]},S(t,OUT_T+.2,OUT_T+1));
 fig({...o,x:FX,y:GR+2,s:FS,dim:Math.max(d*.8,.35*S(t,OUT_T,OUT_T+.6))});
 const e=S(t,OUT_T+.5,OUT_T+.8)*(1-S(t,11.6,12));if(e>0){g.globalAlpha=e;txt('BURNT OUT',FX+60,GR-250,34,'#ff8a7a',2);g.globalAlpha=1}
 if(t>OUT_T+1.2&&t<12.5)for(let i=0;i<3;i++){const q=((t-OUT_T)*.5+i/3)%1;g.globalAlpha=Math.sin(q*3.14)*.8;txt('z',FX+170+q*40,GR-190-q*60,24+q*14,'#9fc4ea',0);g.globalAlpha=1}
 if(t>OUT_T){g.fillStyle=`rgba(3,5,12,${.35*S(t,OUT_T,OUT_T+.8)})`;g.fillRect(0,0,1080,PH)}
 dimTop(t,14.6);lab(t,0,'BURNS BOTH ENDS',RED,540,t<1.6?null:n+(n==1?' PAGE':' PAGES'))}
function bottom(t){const k=S(t,12.5,15.3);room(t,k);chair(FX-6,mixc([70,88,127],[92,38,18],k));desk(k);const L=lenB(t),a=CX-L0/2,b=a+L,on=t>=1.6;
 light(b,CY,430,on?1-.5*k:0);candle(a,b,k);if(on){flame(t,b,CY,.9,3);burst(t,1.6,b,CY-20,10,70,['#ffd36a','#fff'],.5)}
 const n=Math.floor(Math.max(0,Math.min(t,12.3)-1.6)*PR_B);pages(t,n,k,PR_B,t<12.3?1.6:999);
 let o=t<1.6?{...CHAIR,hl:[52,-112],hr:[64,-112],tilt:.3}:WRITE(t,9);if(t>12.3)o=mixP(o,{...CHAIR,...cheer(t)},S(t,12.3,12.8));fig({...o,x:FX,y:GR+2,s:FS,k});
 burst(t,12.4,STK,TB-120,30,240);motes(t,k);lab(t,0,'ONE STEADY FLAME',GOLD,540,t<1.6?null:n+(n==1?' PAGE':' PAGES'),k,1)}
go({title:'SAME CANDLE. SAME NIGHT.',size:60,clock:[[1.6,'9 PM'],[3.6,'11 PM'],[5.6,'1 AM'],[7.6,'3 AM'],[9.6,'5 AM'],[12.3,'7 AM']],c1:'BOTH ENDS BURN OUT.',c2:'STEADY LASTS.',q:['ARE YOU BURNING','AT BOTH ENDS?']});
