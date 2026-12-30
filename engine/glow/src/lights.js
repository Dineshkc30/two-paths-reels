window.SUNX=540;window.MOONX=860;const WY=x=>118+70*(1-((x-540)/430)**2),NB=24,BT=i=>1.9+i*.43,BX=i=>140+i*(800/(NB-1)),BCOL=['#ffd36a','#ff9ab0','#9fe0ff','#b8ff9a'];
const WORDS={3:'CUP OF TEA',8:'A LITTLE NOTE',13:'HOW WAS YOUR DAY?',18:'A LONG HUG'};
function wire(k){const c=mixc([150,170,200],[92,38,18],k);for(const x of[110,970]){line([[x,GR+2],[x,WY(x)-20]],9,c)}const pts=[];for(let x=110;x<=970;x+=20)pts.push([x,WY(x)]);line(pts,3,mixc([120,140,175],[92,38,18],k))}
function bulb(x,y,c,a=1){g.globalAlpha=a;line([[x,y],[x,y+8]],4,'#55607a');glow(c,26);g.beginPath();g.ellipse(x,y+20,9,13,0,0,7);g.fillStyle=c;g.fill();noglow();g.globalAlpha=1}
const STAND={hl:[-24,-95],hr:[26,-95]};
function topS(t){ground(t,0);wire(0);const d=S(t,12.6,15),RK=6.9,BOOM=7.6;
 const lit=S(t,RK-.5,RK),rq=P(t,RK,BOOM);if(t>RK&&t<BOOM){const x=lerp(300,540,rq),y=lerp(GR-10,210,rq);for(let i=0;i<8;i++){g.globalAlpha=1-i/8;dot(x-(i*30*(240/376))*.1-i*3,y+i*14,6-i*.5,'#ffd36a')}g.globalAlpha=1}
 if(t>BOOM){burst(t,BOOM,540,210,44,330,['#ff9ab0','#ffd36a','#9fe0ff','#fff'],1.6);burst(t,BOOM+.25,400,240,26,200,['#b8ff9a','#fff'],1.4);burst(t,BOOM+.45,690,230,26,200,['#ffd36a','#ff9ab0'],1.4);const f=Math.exp(-(t-BOOM)*3);if(f>.02){g.fillStyle=`rgba(255,220,170,${.22*f})`;g.fillRect(0,0,1080,PH)}}
 if(t>RK-.6&&t<RK+.1){line([[300,GR],[300,GR-36]],8,'#e8566a');dot(300,GR-40,4+3*Math.sin(t*30),'#ffd36a')}
 const cheerP=S(t,BOOM,BOOM+.3)*(1-S(t,BOOM+1.4,BOOM+1.9)),away=S(t,9,12.2),px=lerp(640,790,away);
 let mo=STAND;if(t>RK-.8&&t<RK)mo={...STAND,lean:.5,cr:30,hr:[80,-40]};mo=mixP(mo,cheer(t),cheerP);if(t>9)mo=mixP(mo,{hl:[-20,-95],hr:[40,-150],tilt:.3},S(t,10,10.6)*(1-S(t,11.6,12)));
 fig({...mo,x:440+(t>RK-.8&&t<RK?-80*S(t,RK-.9,RK-.6):0),y:GR+2,dim:d*.8});
 let po=mixP(face(STAND,-1),face(cheer(t),-1),cheerP);if(t>9)po=mixP(po,{...STAND,tilt:.4,lean:.05},S(t,9,9.6));
 fig({...po,x:px+(away>0&&away<1?0:0),y:GR+2,dim:d*.8,dress:t>9.3?1:-1,...(away>0&&away<1?walk(t*7,26):{})});
 dimTop(t,14.6);lab(t,0,'WAITS FOR BIG DAYS',RED)}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);wire(k);const close=S(t,2,12.2),px=lerp(640,560,close),mx=lerp(440,470,close);
 let n=0;for(let i=0;i<NB;i++){const b=BT(i);if(t>=b+.4){n++;bulb(BX(i),WY(BX(i)),BCOL[i%4],1)}else if(t>b){const q=sm((t-b)/.4);bulb(lerp(mx+36,BX(i),q),lerp(GR-200,WY(BX(i)),q)-40*Math.sin(q*3.14),BCOL[i%4],.9)}}
 for(const i in WORDS){const b=BT(+i),a=S(t,b-.1,b+.2)*(1-S(t,b+1.1,b+1.5));if(a>0){g.globalAlpha=a;txt(WORDS[i],280,GR-150-(t-b)*12,23,'#fff3d6',1);g.globalAlpha=1}}
 let reach=0;for(let i=0;i<NB;i++){const b=BT(i);reach=Math.max(reach,S(t,b-.25,b-.05)*(1-S(t,b+.05,b+.3)))}
 let mo=mixP(STAND,{...STAND,hr:[40,-196],er:-1,tilt:.3},reach);if(t>12.3)mo=mixP(mo,cheer(t),S(t,12.4,12.9));
 fig({...mo,x:mx,y:GR+2,k});let po=face(STAND,-1);if(t>3)po=mixP(po,face({hl:[-24,-95],hr:[30,-130],tilt:.3},-1),S(t,3,3.6));if(t>12.3)po=mixP(po,face(cheer(t+.5),-1),S(t,12.4,12.9));
 fig({...po,x:px,y:GR+2,k,dress:-1});hearts(t,4,20,(mx+px)/2,GR-260);burst(t,12.45,540,WY(540),30,280);motes(t,k);lab(t,0,'ONE SMALL THING A DAY',GOLD,540,null,k,1)}
go({title:'SAME LOVE. SAME YEAR.',clock:[[1.6,'DAY 1'],[3.8,'DAY 50'],[5.6,'DAY 120'],[6.8,'HER BIRTHDAY'],[9.2,'DAY 250'],[12.4,'DAY 365']],c1:'BIG MOMENTS FADE.',csize:66,c2:'SMALL ONES STAY LIT.',csize2:64,q:['WHAT SMALL THING','DO THEY DO FOR YOU?']});
