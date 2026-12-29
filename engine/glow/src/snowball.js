const GR=462,Y=t=>20*P(t,1.6,12.2),FV=y=>200*(1.005**(12*y)-1)/.005,gbp=v=>'£'+Math.round(v).toLocaleString('en-GB');window.SUNX=880;
function land(t,k,scr){sky(t,k,scr*.4);g.beginPath();g.moveTo(-20,PH+10);for(let x=-20;x<=1100;x+=20)g.lineTo(x,GR-46-26*Math.sin((x+scr*.35)*.005)-14*Math.sin((x+scr*.35)*.013));g.lineTo(1100,PH+10);g.fillStyle=mixc([34,56,96],[206,134,92],k);g.fill();
 for(let i=0;i<9;i++){const X=((i*170+rnd(i)*80-scr*.6)%1530+1530)%1530-180,h=70+50*rnd(i+3);for(const q of[0,1,2]){g.beginPath();g.moveTo(X-h*(.42-q*.1),GR-14-h*q*.42);g.lineTo(X,GR-14-h*(q*.42+.62));g.lineTo(X+h*(.42-q*.1),GR-14-h*q*.42);g.closePath();g.fillStyle=mixc([19,36,64],[120,66,54],k);g.fill()}}
 const G=g.createLinearGradient(0,GR,0,PH);G.addColorStop(0,mixc([206,226,248],[255,232,190],k));G.addColorStop(1,mixc([88,120,170],[214,140,96],k));g.beginPath();g.moveTo(-20,PH+10);for(let x=-20;x<=1100;x+=20)g.lineTo(x,GR+3*Math.sin((x+scr)*.02));g.lineTo(1100,PH+10);g.fillStyle=G;g.fill();
 for(let i=0;i<16;i++){const X=((i*77+rnd(i)*60-scr)%1240+1240)%1240-60;g.globalAlpha=.35;line([[X,GR+22+rnd(i)*50],[X+26,GR+22+rnd(i)*50]],4,mixc([130,165,210],[226,160,112],k))}g.globalAlpha=1}
function coin(x,y,r,a=1){g.globalAlpha=a;glow('rgba(255,200,80,.9)',16);dot(x,y,r,'#ffcf5a');noglow();g.font=`900 ${r*1.3}px "Segoe UI Black"`;g.letterSpacing='0px';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#7a4d08';g.fillText('£',x,y+1);g.globalAlpha=1}
const DROP=[...Array(14)].map((_,i)=>1.75+i*.74);
function ball(x,y,r,rot,k,gold){glow(gold>.3?'rgba(255,200,90,.95)':'rgba(170,215,255,.8)',24+20*gold);const G=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.05);G.addColorStop(0,'#ffffff');G.addColorStop(.55,mixc([222,238,255],[255,226,150],gold));G.addColorStop(1,mixc([128,168,216],[232,150,58],gold));g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=G;g.fill();noglow();
 g.save();g.beginPath();g.arc(x,y,r-2,0,7);g.clip();for(let i=0;i<3+r/7;i++){const a=rot+i*2.4,q=r*(.25+.62*rnd(i+2));at(x+Math.cos(a)*q,y+Math.sin(a)*q,1,a+1.57,()=>{if(i%3==0&&r>26)coin(0,0,Math.min(15,r*.2),.9);else line([[-r*.1,0],[r*.1,2]],4,`rgba(110,150,205,${.45*(1-gold*.7)})`)})}g.restore()}
function snowman(t,x){const m=S(t,8.2,11.4),b=[pop(t,2.6),pop(t,3.6),pop(t,4.5)];if(!b[0])return;const sq=1-.93*m,w=1+.95*m;g.save();g.translate(x,GR+6);g.scale(w,sq);glow('rgba(170,215,255,.7)',18);for(const[i,yy,r]of[[0,-52,56],[1,-136,42],[2,-202,31]])if(b[i])dot(0,yy,r*b[i],mixc([240,248,255],[140,196,240],m));noglow();g.restore();
 const hy=lerp(GR-196,GR-4,m**1.3);if(b[2]){const p=pop(t,5.0);if(p)at(x+lerp(0,34,m),hy-2,p,.25*m,()=>{g.fillStyle='#141826';g.beginPath();g.roundRect(-30,-11,27,20,7);g.roundRect(3,-11,27,20,7);g.fill();line([[-6,-5],[6,-5]],5,'#141826')});
  const h=pop(t,5.5);if(h)at(x+lerp(0,-52,m),hy-lerp(28,8,m),h,-.12-.35*m,()=>{g.fillStyle='#d9485a';g.fillRect(-38,-6,76,9);g.fillRect(-24,-46,48,42);g.fillStyle='#ffd36a';g.fillRect(-24,-18,48,9)});
  const s=pop(t,6.1);if(s&&m<.75){g.globalAlpha=1-m;at(x,hy+34,s,0,()=>{line([[-26,0],[0,8],[26,0]],15,'#ff9a4d');line([[16,6],[24,46]],14,'#ff9a4d')});g.globalAlpha=1}}
 if(m>.05&&m<1)for(let i=0;i<6;i++){const q=(t*1.3+i/6)%1;g.globalAlpha=(1-q)*.8;dot(x-70+i*28,lerp(GR-150*(1-m),GR,q*q),5,'#8fd0ff')}g.globalAlpha=1}
function topS(t){land(t,0,90);const warm=S(t,7.6,9)*(1-S(t,12,14));if(warm){const R=g.createRadialGradient(890,130,10,890,130,360);R.addColorStop(0,`rgba(255,220,130,${.6*warm})`);R.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=R;g.fillRect(400,0,680,480)}
 const sad=S(t,10.6,11.6),dim=S(t,12.6,15);snowman(t,690);
 let o={x:430,y:GR+4,s:.95,el:t<8.6?-1:1,dim:dim*.85};const b=t*7.2;
 if(t<1.7)o={...o,hl:[-60,-215],hr:[60,-215],y:GR+4-34*Math.abs(Math.sin(t*6.5))};
 else if(t<8.6){const w=Math.max(0,Math.sin(b*.5));o.lean=.18*Math.sin(b*.5);o.hl=[-64,-170-50*Math.sin(b)];o.hr=[64,-170+50*Math.sin(b)];o.y-=16*Math.abs(Math.sin(b));o.fr=[24,-18*w]}
 else{const run=S(t,8.6,9.1);o.x=lerp(430,560,run);o.lean=lerp(.5,.35,sad);o.hl=[lerp(80,30,sad),lerp(-140-20*Math.sin(t*14),-70,sad)];o.hr=[lerp(96,46,sad),lerp(-110+20*Math.sin(t*14),-62,sad)];o.cr=58*sad;o.fl=[lerp(-20,14,sad),0];o.fr=[lerp(20,48,sad),0];o.tilt=.8*sad}
 fig(o);
 for(const a of DROP){const q=(t-a)/.42;if(a<8.4&&q>0&&q<1)coin(o.x,lerp(-30,GR-250,q*q),17);const e=(t-a-.42)/.5;if(a<8.4&&e>0&&e<1){for(let i=0;i<8;i++){const an=i*.785;g.globalAlpha=1-e;dot(o.x+Math.cos(an)*80*e,GR-250+Math.sin(an)*60*e,5,i%2?'#ffd36a':'#fff')}g.globalAlpha=1}}
 snow(t,1-.8*warm);dimTop(t,14.6);g.globalAlpha=S(t,1.6,2)*(1-.4*S(t,14.6,16));txt('SPENDS IT',210,52,38,'#ff8a7a',3);if(t>1.7)txt('£0 left',210,108,34,'#ffffff',1);g.globalAlpha=1}
function bottom(t){const k=S(t,12.4,15.2),v=FV(Y(t)),r=17+104*Math.sqrt(v/FV(20)),go=S(t,1.6,2.2)*(1-S(t,12.0,12.7)),dist=t<1.6?0:Math.min(t,12.4)-1.6,scr=90+dist*150,bx=lerp(350,630,S(t,2,12.2)),rot=dist*150/Math.max(30,r)*.8,gold=S(t,10.5,13);
 land(t,k,scr);
 const jump=P(t,13.1,13.9),px=bx-r*.86-64;let o={x:px,y:GR+4,s:.9,k,el:t<1.7||t>13?-1:1};
 if(t<1.7)o={...o,x:262,hl:[-60,-215],hr:[60,-215],y:GR+4-34*Math.abs(Math.sin(t*6.5))};
 else if(t<12.7){const w=t*8.5,hh=-Math.min(168,Math.max(40,r*1.15)),low=1-cl((r-17)/70);o.x=lerp(262,px,S(t,1.7,2.1));o.lean=.62+.3*low;o.cr=8+40*low;o.hl=[82,hh+10];o.hr=[90,hh-12];o.fl=[-34+Math.cos(w)*30*go,-Math.max(0,Math.sin(w))*18*go];o.fr=[-6-Math.cos(w)*30*go,-Math.max(0,-Math.sin(w))*18*go];o.tilt=.2}
 else{const top=GR-2*r+4,j=sm(jump),win=S(t,13.9,14.5),cr=S(t,12.75,13.05)*(1-S(t,13.1,13.2));o.s=lerp(.9,.74,j);o.x=lerp(px,bx,j);o.y=lerp(GR+4,top,j)-90*Math.sin(Math.PI*jump);o.cr=44*cr+20*Math.sin(Math.PI*P(t,13.9,14.2));o.hl=[lerp(-40,-84,win),lerp(-150-60*Math.sin(Math.PI*jump),-222-7*Math.sin(t*3),win)];o.hr=[lerp(40,84,win),lerp(-150-60*Math.sin(Math.PI*jump),-222+7*Math.sin(t*3),win)]}
 ball(bx,GR+6-r,r,rot,k,gold);fig(o);
 for(const a of DROP){const q=(t-a)/.42;if(a<12&&q>0&&q<1)coin(bx,lerp(-30,GR-2*r-8,q*q),17)}
 if(go>0)for(let i=0;i<9;i++){const q=(t*2+i/9)%1;g.globalAlpha=(1-q)*.8*go;dot(bx-r*.5-q*70,GR+2-34*Math.sin(q*3.1)*(.5+r/160),6*(1-q)+1,'#fff')}g.globalAlpha=1;
 snow(t,1-k*.8,60);motes(t,k);
 g.globalAlpha=S(t,1.6,2);txt('INVESTS IT',210,52,38,mixc([255,214,110],[255,255,255],k),3,'rgba(255,170,50,.8)');if(t>1.7){txt(t>12.2?gbp(FV(20)):gbp(v),210,112,lerp(34,54,S(t,11.8,12.6)),'#fff',1,k>.1?'rgba(255,180,60,.9)':null)}g.globalAlpha=S(t,12.6,13.2);txt('£48,000 paid in',210,166,27,'#fff3d6',0);
 g.globalAlpha=1}
const CL=[...Array(20)].map((_,i)=>[1.6+i*.53,'YEAR '+(i+1)]);CL.push([12.2,'20 YEARS LATER']);
window.DUR=23.6;window.renderAt=t=>compose(t,{top:topS,bottom,title:'SAME £200 A MONTH.',clock:CL,calm:1,note:'Example: 6% growth a year. Not guaranteed. Not financial advice.',dawn:[12.4,15.2],close:15.3,c1:'SMALL MONEY. LONG TIME.',c2:'BIG DIFFERENCE.',csize:58,end:20,q:['WHAT COULD YOU DO','WITH £200 A MONTH?']});
