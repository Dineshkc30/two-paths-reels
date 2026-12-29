window.SUNX=820;const SX=650,FX=SX-92;
const DIG={cr:56,lean:.62,tilt:.5,hl:[78,-14],hr:[92,-10],fl:[-14,0],fr:[34,0]},UP={hl:[40,-120],hr:[78,-176],tilt:.4,lean:.12,er:-1},WAIT={hl:[30,-150],hr:[-14,-148],tilt:-.1,el:-1,er:1};
function seedAt(x,y,a=1){g.globalAlpha=a;glow('rgba(255,210,110,1)',18);g.beginPath();g.ellipse(x,y,11,8,.4,0,7);g.fillStyle='#ffd98a';g.fill();noglow();g.globalAlpha=1}
function mound(k,h=1){g.beginPath();g.ellipse(SX,GR,70,16*h,0,Math.PI,0);g.fillStyle=mixc([70,52,58],[150,86,56],k);g.fill()}
function roots(f,k,seed=0){if(f<=0)return;const c=mixc([255,206,110],[255,236,170],k);glow('rgba(255,200,90,.9)',14);g.globalAlpha=.85;
 const B=[[0,0,1],[-1,.5,.8],[1,.55,.8],[-1.6,.85,.55],[1.7,.9,.55],[-.4,1,.6],[.5,1,.6]];
 B.forEach(([dx,dy,w],i)=>{const q=cl(f*1.4-i*.09);if(q<=0)return;const pts=[];for(let j=0;j<=10;j++){const s=j/10*q;pts.push([SX+dx*s*110+6*Math.sin(s*9+i+seed),GR+8+s*dy*80+4])}line(pts,2.5+2.5*w*(1-.4*i/7),c)});noglow();g.globalAlpha=1}
function tree(h,k){if(h<=0)return;const c=mixc([170,120,90],[150,92,52],k);glow('rgba(255,200,100,.6)',20*h);line([[SX,GR],[SX,GR-230*h]],16*h+3,c);line([[SX,GR-130*h],[SX-60*h,GR-185*h]],9*h+2,c);line([[SX,GR-150*h],[SX+66*h,GR-205*h]],9*h+2,c);noglow();
 if(h>.25){const a=cl((h-.25)/.75);for(const[dx,dy,r]of[[0,-250,78],[-72,-205,58],[74,-218,60],[-36,-275,52],[44,-282,50]]){glow('rgba(255,210,110,.9)',34);dot(SX+dx*a,GR+dy*h,r*a,mixc([96,170,110],[150,206,96],k));noglow()}for(let i=0;i<7;i++)dot(SX+(rnd(i)-.5)*150*a,GR-(200+rnd(i+3)*90)*h,7*a,'#ffe08a')}}
function sprout(h,k){if(h<=0)return;const c='#9fe09a';glow('rgba(140,255,140,.8)',14);line([[SX,GR],[SX,GR-34*h]],5,c);g.beginPath();g.ellipse(SX-11*h,GR-36*h,12*h,6*h,-.5,0,7);g.ellipse(SX+11*h,GR-38*h,12*h,6*h,.5,0,7);g.fillStyle=c;g.fill();noglow()}
const can=tilt=>(A,B)=>at(B[0]+4,B[1]+6,1,tilt,()=>{g.fillStyle='#8fb4e6';g.beginPath();g.roundRect(-8,-4,40,34,6);g.fill();line([[30,4],[62,-16]],6,'#8fb4e6');line([[-6,0],[-14,-14],[6,-14]],4,'#8fb4e6')});
function topS(t){const d=S(t,12.6,15);ground(t,0);const T=t-1.6,on=t>1.6&&t<12,q=on?(T/2.1)%1:0,dg=on?S(q,0,.18)*(1-S(q,.62,.78)):0,lift=on?S(q,.22,.36)*(1-S(q,.5,.62)):0;
 const grow=on?S(q,.8,1):S(t,.2,1.5)*(t<1.6?1:0);roots(grow*.22,0,1);mound(0,1-.5*dg);
 let o=mixP(WAIT,DIG,dg);o=mixP(o,{...DIG,...UP,cr:30},lift);if(t>12.4)o=mixP(WAIT,{hl:[-30,-100],hr:[44,-214],er:-1,tilt:.6},S(t,12.4,13));
 if(t<1.6)o={};else if(t<2.2)o=mixP(walk(t*9),o,S(t,1.9,2.2));const inHand=lift>.4;fig({...o,x:lerp(FX-80,FX,S(t,1.6,2.1)),y:GR+2,s:.98,dim:d*.8,hold:inHand?(A,B)=>seedAt(B[0]+8,B[1]-6):null});if(!inHand)seedAt(SX,GR-4-10*dg*(1-lift));
 if(inHand){g.globalAlpha=S(q,.36,.42)*(1-S(q,.5,.55));txt('?',FX+40,GR-260,44,'#ff9a8a',1);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'DIGS IT UP TO CHECK',RED)}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);const T=t-1.6,on=t>1.6&&t<12.2,q=on?(T/1.6)%1:0,po=on?S(q,.1,.3)*(1-S(q,.75,.95)):0,rf=t<1.6?S(t,.2,1.5)*.22:.22+.78*P(t,1.6,12.2);
 roots(rf,k);mound(k,1);const th=S(t,12.45,13.7),sp=S(t,10.6,11.4)*(1-th);sprout(sp,k);tree(th,k);if(th<.4)seedAt(SX,GR-4,1-th*2.5);
 if(po>.5)for(let i=0;i<4;i++){const z=(q*3+i/4)%1;g.globalAlpha=.9;dot(SX-38+i*6,GR-150+z*140,5,'#9fd0ff')}g.globalAlpha=1;
 let o=mixP({hl:[-26,-95],hr:[60,-150],tilt:.3},{hl:[-26,-95],hr:[70,-168],lean:.16,tilt:.5},po);if(t>12.3)o=mixP(o,cheer(t),S(t,13.2,13.8));if(t<1.6)o={};else if(t<1.9)o=mixP({},o,S(t,1.6,1.9));
 fig({...o,x:FX-80,y:GR+2,s:.98,k:Math.max(k,.02),hold:t>1.75&&t<13.2?can(-.1-.7*po):null});burst(t,12.6,SX,GR-240,30,260);motes(t,k);lab(t,0,'WATERS IT EVERY DAY',GOLD,540,null,k,1)}
go({title:'SAME SEED.',clock:[[1.6,'DAY 1'],[3.7,'DAY 7'],[5.8,'DAY 21'],[7.9,'DAY 40'],[10,'DAY 60'],[12.4,'DAY 90']],c1:'ROOTS GROW FIRST.',csize:64,c2:'KEEP WATERING.',csize2:72,q:['WHAT ARE YOU','STILL WATERING?']});
