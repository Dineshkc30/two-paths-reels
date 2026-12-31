window.SUNX=560;window.MOONX=900;const HX=720,HY=230,FT=i=>1.9+i*.45,PILE=[[150,GR-22],[194,GR-22],[238,GR-22],[172,GR-62],[216,GR-62]];
const CL=[[0,0],[-30,10],[30,10],[-15,36],[15,36],[-45,36],[45,36],[0,62],[-30,62]],DAYS=t=>Math.round(cl((t-1.6)/9.3)*30),FAKE=d=>5000*1.02**d;
function hookAt(x,y,red){line([[x,-30],[x,y]],3,'#cfdcf2');g.beginPath();g.moveTo(x,y);g.lineTo(x,y+46);g.arc(x-18,y+46,18,0,Math.PI);g.lineTo(x-36,y+28);g.lineCap='round';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#dfe8f7';glow('rgba(190,220,255,.8)',14);g.stroke();noglow();
 line([[x-36,y+28],[x-24,y+40]],6,red>0?mixc([223,232,247],[255,70,70],red):'#dfe8f7');if(red>0){g.globalAlpha=red*(.6+.4*Math.sin(Date.now()*0+y));glow('rgba(255,60,60,1)',24*red);dot(x-32,y+34,8,'#ff5a5a');noglow();g.globalAlpha=1}
 pillTxt('2% A DAY',x,y-112,30,1,'rgba(255,207,90,.95)','#2a1a05','rgba(255,190,70,.8)')}
function pile(t,gone){PILE.forEach((p,i)=>{if(!gone||t<FT(4-i))coinAt(p[0],p[1],21)})}
function topS(t){ground(t,0);const d=S(t,12.6,15),yank=S(t,12.3,12.8),hy=lerp(-150,HY,S(t,.1,1.3))-760*yank*yank,day=DAYS(t),n=t<FT(4)+.4?0:5+Math.floor((FAKE(day)-5000)/1000);
 hookAt(HX,hy,0);let m=0;for(let i=0;i<5;i++)if(t>FT(i)+.4)m++;const cnt=Math.max(m,n);for(let i=0;i<cnt;i++){const c=CL[i],a=i>=5?S(t,FT(4)+.4+(i-4)*1.6,FT(4)+.8+(i-4)*1.6):1;if(a>0)coinAt(HX-18+c[0],hy+76+c[1],18,a)}
 pile(t,1);for(let i=0;i<5;i++){const q=(t-FT(i))/.4;if(q>0&&q<1){const p=PILE[4-i],c=CL[i];coinAt(lerp(p[0],HX-18+c[0],q),lerp(p[1],HY+76+c[1],q)-120*Math.sin(q*3.14),20)}}
 const reach=S(t,11.4,12.2),x=lerp(360,560,reach);let o={...DEF,tilt:-.3};if(t>1.6&&t<11.4)o=mixP(o,{...DEF,tilt:-.5,hl:[-26,-95],hr:[70,-196],er:-1,lean:.05},S(t,1.6,2));if(t>4.2&&t<11.4)o={...o,cr:6+6*Math.sin(t*6)};
 if(t>=11.4)o=mixP({...walk(t*9,30),lean:.1,tilt:-.5},{...DEF,tilt:-.8,hl:[40,-262],hr:[62,-258],el:-1,er:1},S(t,12,12.25));if(t>12.6)o=mixP(o,{...SIT,hl:[36,-86],hr:[44,-80]},S(t,12.8,13.6));
 fig({...o,x,y:GR+2,s:.9,dim:d*.8});dimTop(t,14.6);lab(t,0,'TAKES THE BAIT',RED,250,t<12.4?gbp(FAKE(day))+' on screen':'£0 left')}
function bottom(t){const k=S(t,12.5,15.3),yank=S(t,12.3,12.8),hy=lerp(-150,HY,S(t,.1,1.3))-760*yank*yank,sw=S(t,1.6,2.6),hx=HX-60*sw*(.5+.5*Math.sin((t-1.6)*1.4-1.57));ground(t,k);
 hookAt(hx,hy,S(t,2.2,2.6)*(1-yank));pile(t,0);const close=sw*(.5+.5*Math.sin((t-1.6)*1.4-1.57));
 let o={...DEF,tilt:-.3};if(t>1.6)o=mixP(o,{...DEF,lean:-.08,tilt:.35*Math.sin(t*8)*close,hl:[-26,-95],hr:[78,-150],er:-1},S(t,1.6,2.1));if(t>12.3)o=mixP(o,cheer(t),S(t,12.5,13));
 fig({...o,x:360,y:GR+2,s:.9,k});const ex=S(t,2.2,2.4)*(1-S(t,3.4,3.7));if(ex>0)pillTxt('!',400,GR-272,36,ex,'#ff5a5a','#fff','rgba(255,80,80,.8)');
 burst(t,12.8,194,GR-60,28,220);motes(t,k);lab(t,0,'SPOTS THE HOOK',GOLD,250,'£5,000 kept',k,1)}
go({title:'SAME £5,000. SAME OFFER.',clock:[[1.6,'DAY 1'],[4.7,'DAY 10'],[7.8,'DAY 20'],[10.9,'DAY 30'],[12.1,'WITHDRAW?']],c1:'TOO GOOD TO BE TRUE?',csize:62,c2:"IT'S A HOOK.",q:['WOULD YOU HAVE','SPOTTED THE HOOK?'],note:'Example story and figures. Not financial advice.'});
