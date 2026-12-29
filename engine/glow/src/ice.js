const FY=SEA-14;
function aurora(t,a){g.save();g.globalCompositeOperation='lighter';for(let j=0;j<3;j++){for(let x=-20;x<1100;x+=26){const y=120+j*34+34*Math.sin(x*.006+t*.35+j*2),h=110+40*Math.sin(x*.013-t*.5+j);const G=g.createLinearGradient(0,y-h,0,y+20);const c=j==1?'90,120,255':'60,220,170';G.addColorStop(0,`rgba(${c},0)`);G.addColorStop(.8,`rgba(${c},${.12*a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x,y-h,27,h+20)}}g.restore()}
const JAG=[[0,0],[11,12],[-7,24],[8,38],[-3,54]];
function floe(x0,x1,t,k,jl,jr,bob){const top=FY+bob;g.beginPath();if(jl)JAG.forEach((q,i)=>i?g.lineTo(x0+q[0],top+q[1]):g.moveTo(x0+q[0],top+q[1]));else{g.moveTo(x0,top);g.lineTo(x0,top+54)}if(jr)[...JAG].reverse().forEach(q=>g.lineTo(x1+q[0],top+q[1]));else{g.lineTo(x1,top+54);g.lineTo(x1,top)}g.closePath();const G=g.createLinearGradient(0,top,0,top+56);G.addColorStop(0,mixc([225,242,255],[255,238,205],k));G.addColorStop(.25,mixc([140,190,232],[242,178,120],k));G.addColorStop(1,mixc([44,92,150],[150,86,74],k));glow(k>.4?'rgba(255,190,90,.6)':'rgba(120,190,255,.55)',20);g.fillStyle=G;g.fill();noglow();g.lineWidth=4;g.strokeStyle=mixc([240,250,255],[255,246,220],k);g.beginPath();g.moveTo(x0,top);g.lineTo(x1,top);g.stroke()}
const CROSS=(s)=>({hl:[20*s,-140],hr:[-20*s,-136]});
function world(t,k,gap,seed,seam=0){sky(t,k,0);aurora(t,1-k);seaBack(t,k,0);const b1=3*Math.sin(t*1.2),b2=3*Math.sin(t*1.2+1.4*cl(gap/80));floe(-60,540-gap/2,t,k,0,1,b1);floe(540+gap/2,1140,t,k,1,0,b2);
 if(t<1.6&&t>.15||gap<14){const q=S(t,.15,.5);if(seam<=0&&gap<14&&t<2){line(JAG.map(z=>[540+z[0],FY+z[1]*q]),7,'#0b1c38');}}
 if(seam>0){glow('rgba(255,196,70,1)',30);const n=JAG.map(z=>[540+z[0],FY+z[1]+b1]);const m=Math.max(2,Math.ceil(seam*5));line(n.slice(0,m),9,'#ffd766');for(const[dx,dy]of[[-34,30],[30,20],[-22,46]])if(seam>.7)line([[540+dx*.15,FY+dy+b1],[540+dx,FY+dy+7+b1]],5,'#ffd766');noglow()}return[b1,b2]}
function burstIce(t,a){const q=(t-a)/.7;if(q<0||q>1)return;for(let i=0;i<16;i++){g.globalAlpha=1-q;dot(540+(rnd(i)-.5)*260*q,FY-(150*rnd(i+3)+40)*q+190*q*q,7*(1-q)+1,'#e4f5ff')}g.globalAlpha=1}
const heart=(x,y,s,a)=>{g.globalAlpha=a;at(x,y,s,0,()=>{glow('rgba(255,180,80,1)',26);g.beginPath();g.moveTo(0,16);g.bezierCurveTo(-38,-10,-20,-36,0,-16);g.bezierCurveTo(20,-36,38,-10,0,16);g.fillStyle='#ffd36a';g.fill();noglow()});g.globalAlpha=1};
// both stories open the same way: together, then a crack, then backs turned
function opening(t){const turn=S(t,1.25,1.7),j=S(t,.18,.35)*(1-S(t,.6,1));return{turn,j}}
function topS(t){const gap=16*S(t,.2,.7)+34*S(t,1.3,2.6)+560*(S(t,2.4,13.5)*.55+.45*P(t,2.4,13.5)),{turn,j}=opening(t);const[b1,b2]=world(t,0,gap,3);burstIce(t,.2);
 const dx=lerp(74,116,turn),lx=540-gap/2-dx,rx=540+gap/2+dx,sit=S(t,11.6,12.6),dim=S(t,12.6,15);
 const gl=S(t,5.3,5.6)*(1-S(t,6.5,6.8)),gr=S(t,7.4,7.7)*(1-S(t,8.6,8.9));// each looks back, never at the same time
 const mk=(s,g1)=>{const face=lerp(s,-s,turn);// s: side partner is on
  const back=lerp(face,s,g1),c=CROSS(back);const o={lean:.12*face*(1-sit)+.22*sit*back,tilt:.45*back*(1-turn*.4)+.3*g1*s,el:turn>.5&&back<0?-1:1,er:turn>.5&&back<0?-1:1,hl:c.hl,hr:c.hr};
  if(t<1.5){const u=1-turn;o.hl=[lerp(c.hl[0],s*46-14,u),lerp(-140,-120-26*Math.sin(t*9),u)];o.hr=[lerp(c.hr[0],s*62,u),lerp(-136,-150+26*Math.sin(t*9),u)];o.lean+=.18*s*u}
  if(sit>0){o.cr=62*sit;o.hl=[lerp(o.hl[0],40*back,sit),lerp(o.hl[1],-66,sit)];o.hr=[lerp(o.hr[0],52*back,sit),lerp(o.hr[1],-60,sit)];o.fl=[lerp(-20,30*back,sit),0];o.fr=[lerp(20,58*back,sit),0];o.tilt=lerp(o.tilt,.9*back,sit)}return o};
 fig({...mk(1,gl),x:lx,y:FY+b1-14*j,s:1.02,dim:dim*.85});fig({...mk(-1,gr),x:rx,y:FY+b2-14*j,s:.98,dress:-lerp(1,-1,turn)||1,dim:dim*.85});
 seaFront(t,0,0,.5);snow(t,1,0);dimTop(t,14.6);g.globalAlpha=S(t,1.6,2)*(1-.5*S(t,14.6,16));txt('BOTH WAIT FOR SORRY',540,52,38,'#ff8a7a',3);g.globalAlpha=1}
function bottom(t){const k=S(t,12.4,15.4),open=16*S(t,.2,.7)+34*S(t,1.3,2.6)+150*P(t,2.4,5.2),shut=S(t,8.3,10.6),gap=open*(1-shut),seam=S(t,10.4,11.3),{turn,j}=opening(t);
 const[b1,b2]=world(t,k,gap,8,seam);burstIce(t,.2);const g5=16+34+150*P(4.75,2.4,5.2);
 // leaper
 const bk=S(t,2.7,3.1),run0=540-gap/2-116,edge=540-gap/2-26,A={lean:0,tilt:.4,...CROSS(1)};let ax=run0,ay=FY+b1,phase=0;
 const c=CROSS(-1),hes=S(t,3.0,3.3)*(1-S(t,3.75,3.95));
 if(t<2.7){if(turn>.5)A.el=A.er=-1;A.lean=.12*lerp(1,-1,turn);A.tilt=.45*lerp(1,-.6,turn);A.hl=c.hl;A.hr=c.hr;if(t<1.5){const u=1-turn;A.hl=[lerp(c.hl[0],32,u),lerp(-140,-120-26*Math.sin(t*9),u)];A.hr=[lerp(c.hr[0],62,u),lerp(-136,-150+26*Math.sin(t*9),u)];A.lean+=.18*u}ax=540-gap/2-lerp(74,116,turn);ay-=14*j}
 else if(t<4.0){A.lean=lerp(-.12,.45*hes,bk);A.tilt=lerp(-.3,.8,bk);A.hl=[lerp(c.hl[0],-34,bk),lerp(-140,-100,bk)];A.hr=[lerp(c.hr[0],36,bk),lerp(-136,-108-20*hes,bk)];ax=lerp(run0,edge-10,S(t,3.0,3.5));ax=lerp(ax,540-gap/2-250,S(t,3.7,4.0));}
 else if(t<4.72){const p=P(t,4,4.72);ax=lerp(540-gap/2-250,edge+6,p*p*.5+p*.5);const w=p*Math.PI*4;A.lean=.5;A.fl=[Math.cos(w)*52,-Math.max(0,Math.sin(w))*34];A.fr=[-Math.cos(w)*52,-Math.max(0,-Math.sin(w))*34];A.hl=[-Math.cos(w)*50,-120];A.hr=[Math.cos(w)*50+10,-120]}
 const land=540+gap/2+44;
 if(t>=4.72){const p=P(t,4.72,5.35);ax=lerp(540-g5/2-20,land,p);ay=lerp(FY+b1,FY+b2,p)-66*Math.sin(Math.PI*p);const sq=Math.sin(Math.PI*P(t,5.35,5.7));if(p<1){A.lean=.35;A.hl=[-66,-200];A.hr=[74,-214];A.fl=[-56,-26];A.fr=[56,-34]}else{A.cr=46*sq;A.lean=.35*sq;A.hl=[lerp(-30,-26,1)-26*sq,-96];const reach=S(t,5.75,6.15);A.hr=[lerp(34,84,reach),lerp(-100,-134,reach)];A.lean+=.12*reach}}
 // partner turns round when they land
 const sees=S(t,5.95,6.4),r0=540+gap/2+lerp(74,116,turn);const B={dress:lerp(1,-1,turn)>0?-1:1,tilt:-.45*(1-turn)+.35*turn,...CROSS(1),lean:.12*turn};if(t<1.5){const u=1-turn;B.hl=[lerp(20,-62,u),-140+26*Math.sin(t*9+1)*u];B.hr=[lerp(-20,-32,u),-130-26*Math.sin(t*9+1)*u];B.lean-=.18*u}
 let bx=r0;if(t>4.7)bx=540+gap/2+lerp(116,152,S(t,4.9,5.4));if(t>5.9){B.dress=sees>.5?-1:1;B.tilt=lerp(.35,-.5,sees);B.lean=lerp(.12,-.12,sees);const take=S(t,6.5,6.95);B.hl=[lerp(20,lerp(-30,-66,take),sees),lerp(-140,lerp(-100,-134,take),sees)];B.hr=[lerp(-20,30,sees),lerp(-136,-98,sees)]}
 const hug=S(t,7.3,7.9)*(1-S(t,11.2,11.9)),look=S(t,11.4,12.1);if(t>7.3){const sep=lerp(108,58,hug),mid=540+gap/2+98-30*S(t,8.3,10.6);ax=mid-sep/2+0;bx=mid+sep/2;if(look>0){ax=mid-50;bx=mid+50}
  A.lean=lerp(.12,.24,hug);A.hl=[lerp(-26,58,hug),lerp(-96,-150,hug)];A.hr=[lerp(84,66,hug),lerp(-134,-176,hug)];A.tilt=.5;B.lean=lerp(-.12,-.24,hug);B.hl=[-66,lerp(-134,-168,hug)];B.hr=[lerp(30,-56,hug),lerp(-98,-140,hug)];B.tilt=-.5;
  if(look>0){A.lean*=1-look;B.lean*=1-look;A.hl=[lerp(A.hl[0],-30,look),lerp(A.hl[1],-96,look)];A.hr=[lerp(A.hr[0],50,look),lerp(A.hr[1],-92,look)];B.hl=[lerp(B.hl[0],-50,look),lerp(B.hl[1],-92,look)];B.hr=[lerp(B.hr[0],32,look),lerp(B.hr[1],-96,look)];A.tilt=lerp(.5,.35,look);B.tilt=lerp(-.5,-.2,look)}}
 fig({...B,x:bx,y:FY+b2-(t<2?14*j:0),s:.98,k});fig({...A,x:ax,y:ay,s:1.02,k});
 if(t>7.9)for(let i=0;i<4;i++){const a=8+i*1.05,q=(t-a)/2;if(q>0&&q<1)heart(ax+50+26*Math.sin(q*5+i*2),FY-250-110*q,.55+.25*rnd(i),Math.sin(q*3.14))}
 seaFront(t,k,0,.5);snow(t,1-k*.8,60);motes(t,k);g.globalAlpha=S(t,1.6,2);txt('ONE MAKES THE FIRST MOVE',540,52,38,mixc([255,214,110],[255,255,255],k),3,'rgba(255,170,50,.8)');g.globalAlpha=1}
window.DUR=23.6;window.renderAt=t=>compose(t,{top:topS,bottom,title:'SAME LOVE. SAME FIGHT.',size:60,clock:[[1.6,'DAY 1'],[4.7,'DAY 2'],[7.4,'DAY 7'],[9.6,'DAY 30'],[12.4,'ONE YEAR LATER']],dawn:[12.4,15.4],close:15.3,c1:'SOMEONE HAS TO MAKE',c2:'THE FIRST MOVE.',csize:62,end:20,q:['WHO SAYS SORRY FIRST','IN YOUR HOME?']});
