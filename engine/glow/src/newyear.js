window.SUNX=300;window.MOONX=600;const sy=x=>x<840?512-(x+20)/860*250:x<920?262:262+(x-920)*.7,ux=u=>lerp(90,876,u);
function hill(t,k){sky(t,k,0);g.fillStyle=mixc([12,21,43],[128,64,44],k);g.fillRect(0,404,1080,140);g.beginPath();g.moveTo(-20,PH+10);for(let x=-20;x<=1100;x+=10)g.lineTo(x,sy(x));g.lineTo(1100,PH+10);const G=g.createLinearGradient(0,250,0,PH);G.addColorStop(0,mixc([190,216,246],[255,226,170],k));G.addColorStop(.35,mixc([82,118,172],[226,146,92],k));G.addColorStop(1,mixc([18,32,62],[118,62,52],k));glow(k>.4?'rgba(255,200,110,.6)':'rgba(130,190,255,.5)',18);g.fillStyle=G;g.fill();noglow();
 line([[900,262],[900,120]],7,'#cfdcf2')}
function flag(t,up){const y=lerp(236,140,up);g.beginPath();g.moveTo(900,y-18);for(let i=0;i<=8;i++)g.lineTo(900+i*11,y-18+6*Math.sin(i*.8-t*6)*i/8);for(let i=8;i>=0;i--)g.lineTo(900+i*11,y+32+6*Math.sin(i*.8-t*6)*i/8);g.closePath();glow('rgba(255,200,80,.9)',20*up);g.fillStyle=up>.5?'#ffcf5a':'#7d8fb0';g.fill();noglow()}
function works(t,a=0){[[a+.1,220,130,'#ffd36a'],[a+.45,620,110,'#7ff0b4'],[a+.8,420,170,'#ff9ab0'],[a+1.15,760,150,'#9fd0ff']].forEach(([b,x,y,c])=>burst(t,b,x,y,26,130,[c,'#fff'],1.1))}
function prints(u,n=26){for(let i=0;i<n;i++){const v=i/n;if(v<u-.03){const x=ux(v);g.globalAlpha=.6;dot(x,sy(x)+9,3.5,'#33507e')}}g.globalAlpha=1}
function topS(t){hill(t,0);flag(t,0);works(t);const u=.62*(1-(1-P(t,1.6,6.2))**2.2),sit=S(t,6.3,7),x=ux(u),slow=1-P(t,3.8,6.2),dim=S(t,12.6,15);prints(u);
 let o=t<1.6?{...cheer(t),y0:-14*Math.abs(Math.sin(t*6))}:mixP({...walk(t*(9+6*slow),lerp(34,60,slow)),lean:lerp(.75,.45,slow),tilt:lerp(1,.2,slow)},SIT,sit);const br=sit*2*Math.sin(t*5);
 fig({...o,x,y:sy(x)+3+(o.y0||0)+0*br,s:.72,cr:(o.cr||0)+br,dim:dim*.85});
 if(t>1.7&&t<4.6)for(let i=0;i<4;i++){const q=(t*3+i/4)%1;g.globalAlpha=(1-q)*.8;line([[x-40-60*q,sy(x)-60-i*28],[x-80-60*q,sy(x)-60-i*28]],4,'#9fd0ff')}
 if(t>3.8&&t<9)for(let i=0;i<3;i++){const q=(t*1.4+i/3)%1;g.globalAlpha=(1-q);dot(x+(i-1)*34,sy(x)-150+sit*42-30*Math.sin(q*3),4.5,'#8fd0ff')}g.globalAlpha=1;
 snow(t,1-.4*S(t,3,5));dimTop(t,14.6);lab(t,0,'SPRINTS, THEN STOPS',RED,340)}
function bottom(t){const k=S(t,12.5,15.3),u=t<1.6?0:.97*P(t,1.6,12),x=ux(u);hill(t,k);works(t);prints(u);const up=S(t,12.3,13.1);flag(t,up);
 let o=t<1.6?{...cheer(t),y0:-14*Math.abs(Math.sin(t*6))}:mixP(walk(t*6.6,38),{},S(t,11.9,12.1));if(t>12)o=mixP({hr:[34,lerp(-90,-190,up)],hl:[20,lerp(-80,-170,up)]},cheer(t),S(t,13.1,13.6));
 fig({...o,x,y:sy(x)+3+(o.y0||0),s:.72,k});snow(t,1-k,40);works(t,12.7);works(t,14.4);motes(t,k);lab(t,0,'ONE STEP EVERY DAY',GOLD,340,null,k,1)}
go({title:'SAME NEW YEAR GOAL.',size:62,clock:[[1.6,'1 JANUARY'],[3.6,'9 JANUARY'],[5.4,'FEBRUARY'],[7.4,'MAY'],[9.4,'AUGUST'],[11,'NOVEMBER'],[12.3,'31 DECEMBER']],c1:"YOU DON'T NEED SPEED.",csize:60,c2:'JUST KEEP GOING.',csize2:68,q:["WHAT'S YOUR ONE",'GOAL FOR 2027?']});
