window.SUNX=540;window.MOONX=930;const CS=.92,MOUTH={...DEF,hr:[34,-206],hl:[-20,-92],er:-1,tilt:-.05},EAR={...DEF,hr:[10,-232],hl:[-20,-92],er:-1,tilt:.35,lean:-.04},IDLE={...DEF,hr:[44,-150],hl:[-20,-92],er:-1},SNAP=11.1;
const hand=(x,o,d)=>[x+d*o.hr[0]*CS,GR+2+o.hr[1]*CS];
function can(x,y,d,k,a=1){g.globalAlpha=a;at(x,y,1,0,()=>{g.beginPath();g.roundRect(-14,-17,28,34,5);g.fillStyle=mixc([150,170,205],[120,60,30],k);g.fill();g.lineWidth=3;g.strokeStyle=mixc([220,232,250],[255,226,170],k);g.stroke();line([[d*14,-17],[d*14,17]],6,mixc([230,240,255],[255,236,190],k))});g.globalAlpha=1}
const bez=(A,B,sag,u)=>{const C=[(A[0]+B[0])/2,(A[1]+B[1])/2+sag];return[(1-u)**2*A[0]+2*u*(1-u)*C[0]+u*u*B[0],(1-u)**2*A[1]+2*u*(1-u)*C[1]+u*u*B[1]]};
function str(A,B,sag,k,u0=0,u1=1){const p=[];for(let i=0;i<=24;i++)p.push(bez(A,B,sag,lerp(u0,u1,i/24)));glow(k>.4?'rgba(255,200,90,.7)':'rgba(150,200,255,.7)',10);line(p,3.5,mixc([210,225,250],[92,38,18],k));noglow()}
function word(x,y,c,a){g.globalAlpha=a;glow(c,12);line([[x-11,y],[x+11,y]],7,c);noglow();g.globalAlpha=1}
const talkP=(t,o)=>({...o,hr:[o.hr[0]+3*Math.sin(t*14),o.hr[1]+2*Math.sin(t*11)],tilt:o.tilt+.04*Math.sin(t*9)});
function topS(t){ground(t,0);const d=S(t,12.6,15),sp=S(t,1.6,SNAP),mx=lerp(330,220,sp),wx=lerp(750,860,sp),go2=S(t,SNAP+.3,SNAP+1);
 let m=t<1.6?IDLE:mixP(IDLE,talkP(t,MOUTH),S(t,1.6,1.9)),w=t<1.6?IDLE:mixP(IDLE,talkP(t+1,MOUTH),S(t,1.7,2));if(t>SNAP){m=mixP(m,{...DEF,tilt:-.3},go2);w=mixP(w,{...DEF,tilt:-.3},go2)}
 const A=hand(mx,m,1),B=hand(wx,w,-1),sag=lerp(70,0,S(t,2,SNAP-.4));
 if(t<SNAP)str(A,B,sag,0);else{const f=S(t,SNAP,SNAP+.7);g.globalAlpha=1-S(t,SNAP+.3,SNAP+1);str(A,bez(A,B,sag,.5).map((v,i)=>v+(i?160*f:0)),sag*.4,0);str(bez(A,B,sag,.5).map((v,i)=>v+(i?160*f:0)),B,sag*.4,0);burst(t,SNAP,(A[0]+B[0])/2,(A[1]+B[1])/2,22,150,['#ff8a7a','#fff'],.7);g.globalAlpha=1}
 if(t>1.9&&t<SNAP)for(let i=0;i<40;i++){const s=1.9+i*.42;const q=(t-s)/.9;if(q>0&&q<1){const P1=bez(A,B,sag,.5*q),P2=bez(A,B,sag,1-.5*q);word(...P1,'#ff9a8a',1);word(...P2,'#ff9a8a',1)}if(q>=1&&q<1.35)burst(t,s+.9,...bez(A,B,sag,.5),8,50,['#ff8a7a','#ffd0c8'],.35)}
 fig({...(t>SNAP+.3?face(m,-1):m),x:mx,y:GR+2,s:CS,dim:d*.8});fig({...(t>SNAP+.3?w:face(w,-1)),x:wx,y:GR+2,s:CS,dim:d*.8,dress:t>SNAP+.3?1:-1});
 if(t<SNAP+.3){can(...A,1,0);can(...B,-1,0)}else{can(mx+30,GR-10,1,0,.8);can(wx-30,GR-10,-1,0,.8)}
 const e=S(t,SNAP-.1,SNAP+.1)*(1-S(t,12.2,12.5));if(e>0){g.globalAlpha=e;txt('SNAP!',540,GR-300,34,'#ff8a7a',2);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'BOTH TALK, NOBODY LISTENS',RED)}
function bottom(t){const k=S(t,12.5,15.3),cl2=S(t,1.6,12.2),mx=lerp(330,430,cl2),wx=lerp(750,650,cl2),turn=i=>1.9+i*2.05,hold=S(t,12.3,12.9);ground(t,k);
 let ti=-1;for(let i=0;i<5;i++)if(t>=turn(i))ti=i;const mT=ti%2==0,nod=s=>.12*Math.sin((t-s)*7);
 let m=IDLE,w=IDLE;if(t>=1.6&&ti<0){m=mixP(IDLE,MOUTH,S(t,1.6,1.9));w=mixP(IDLE,EAR,S(t,1.6,1.9))}
 if(ti>=0){const s=turn(ti),sw=S(t,s,s+.3);const M=mT?talkP(t,MOUTH):{...EAR,tilt:.35+nod(s)},W=mT?{...EAR,tilt:.35+nod(s)}:talkP(t+1,MOUTH);const pM=mT?EAR:MOUTH,pW=mT?MOUTH:EAR;m=ti==0?M:mixP(pM,M,sw);w=ti==0?W:mixP(pW,W,sw)}
 if(t>12.2){m=mixP(m,{...DEF,hr:[96,-118],hl:[-20,-92],tilt:.2},hold);w=mixP(w,{...DEF,hr:[96,-118],hl:[-20,-92],tilt:.2},hold)}
 const A=hand(mx,m,1),B=hand(wx,w,-1),sag=lerp(70,110,cl2);
 if(t<12.3){str(A,B,sag,k);can(...A,1,k);can(...B,-1,k)}else{can(mx+40,GR-10,1,k);can(wx-40,GR-10,-1,k);str([mx+40,GR-24],[wx-40,GR-24],20,k)}
 if(ti>=0&&t<12.1)for(let j=0;j<10;j++){const s=turn(ti)+.35+j*.3;if(s>turn(ti)+1.6)break;const q=(t-s)/.8;if(q>0&&q<1){const P=bez(A,B,sag,mT?q:1-q);word(...P,'#eaf4ff',1)}}
 for(let i=0;i<5;i++){const s=turn(i)+1.1,h=(t-s)/1.4;if(h>0&&h<1&&s<12.2)heartAt((i%2?mx:wx)+12*Math.sin(h*6),GR-250-90*h,.8,Math.sin(h*3.14))}
 fig({...m,x:mx,y:GR+2,s:CS,k});fig({...face(w,-1),x:wx,y:GR+2,s:CS,k,dress:-1});if(hold>.95)dot(540,GR+2-118*CS,10,k>.5?'#fff6dc':'#eef4ff');
 hearts(t,12.8,20,540,GR-260);burst(t,12.5,540,GR-280,30,260);motes(t,k);lab(t,0,'TAKE TURNS TO LISTEN',GOLD,540,null,k,1)}
go({title:'SAME LOVE. SAME STRING.',size:60,clock:[[1.6,'DAY 1'],[3.95,'MONTH 1'],[6,'MONTH 6'],[8.05,'YEAR 1'],[10.1,'YEAR 2'],[12.3,'YEAR 3']],c1:'TALKING IS EASY.',c2:'LISTENING IS LOVE.',q:['WHO REALLY','LISTENS TO YOU?']});
