window.SUNX=300;window.MOONX=150;const ZX=600,ZY=96,ZW=76,ZH=66,ZC=5,ZR=4,ORD=[7,12,0,19,3,16,9,5,14,1,18,10,6,15,2,13,4,17,8,11],PT=i=>1.9+i*.5,PX=400,BXX=210;
const slot=j=>[ZX+(j%ZC)*ZW,ZY+Math.floor(j/ZC)*ZH];
function picture(k){const G=g.createLinearGradient(0,ZY,0,ZY+ZH*ZR);G.addColorStop(0,'#3b2a6e');G.addColorStop(.55,'#e0744a');G.addColorStop(1,'#ffcf6a');g.fillStyle=G;g.fillRect(ZX,ZY,ZW*ZC,ZH*ZR);
 glow('rgba(255,220,120,.9)',30);dot(ZX+190,ZY+170,46,'#fff0b8');noglow();
 g.beginPath();g.moveTo(ZX,ZY+200);g.quadraticCurveTo(ZX+110,ZY+150,ZX+200,ZY+196);g.quadraticCurveTo(ZX+300,ZY+150,ZX+380,ZY+186);g.lineTo(ZX+380,ZY+264);g.lineTo(ZX,ZY+264);g.closePath();g.fillStyle='#4a2a3a';g.fill();
 g.beginPath();g.moveTo(ZX+170,ZY+264);g.quadraticCurveTo(ZX+200,ZY+226,ZX+192,ZY+204);g.lineTo(ZX+200,ZY+204);g.quadraticCurveTo(ZX+215,ZY+230,ZX+232,ZY+264);g.closePath();g.fillStyle='#ffd98a';g.fill();
 for(let i=0;i<6;i++)dot(ZX+30+i*62,ZY+26+18*rnd(i+3),2.5,'#fff')}
function piece(x,y,k,a=1){g.globalAlpha=a;g.beginPath();g.roundRect(x+2,y+2,ZW-4,ZH-4,6);g.lineWidth=3;g.strokeStyle=k>.3?'rgba(92,38,18,.9)':'rgba(20,24,40,.8)';g.stroke();g.globalAlpha=1}
function mini(x,y,j,a=1){g.save();g.globalAlpha=a;g.beginPath();g.roundRect(x-ZW/2+2,y-ZH/2+2,ZW-4,ZH-4,6);g.clip();const[sx,sy]=slot(j);g.translate(x-ZW/2-sx,y-ZH/2-sy);picture(0);g.restore();g.globalAlpha=a;g.beginPath();g.roundRect(x-ZW/2+2,y-ZH/2+2,ZW-4,ZH-4,6);glow('rgba(255,200,110,.8)',14);g.lineWidth=3;g.strokeStyle='#ffe3a8';g.stroke();noglow();g.globalAlpha=1}
function easel(k,placed){const c=mixc([150,175,215],[92,38,18],k);line([[ZX+40,ZY+ZH*ZR],[ZX+10,GR]],8,c);line([[ZX+ZW*ZC-40,ZY+ZH*ZR],[ZX+ZW*ZC-10,GR]],8,c);
 g.fillStyle=mixc([16,24,46],[70,36,30],k);g.fillRect(ZX,ZY,ZW*ZC,ZH*ZR);g.strokeStyle=mixc([50,66,100],[120,70,50],k);g.lineWidth=2;for(let c2=1;c2<ZC;c2++){g.beginPath();g.moveTo(ZX+c2*ZW,ZY);g.lineTo(ZX+c2*ZW,ZY+ZH*ZR);g.stroke()}for(let r=1;r<ZR;r++){g.beginPath();g.moveTo(ZX,ZY+r*ZH);g.lineTo(ZX+ZW*ZC,ZY+r*ZH);g.stroke()}
 if(placed.length){g.save();g.beginPath();placed.forEach(j=>{const[x,y]=slot(j);g.rect(x,y,ZW,ZH)});g.clip();picture(k);g.restore();placed.forEach(j=>{const[x,y]=slot(j);piece(x,y,k)})}
 g.beginPath();g.roundRect(ZX-6,ZY-6,ZW*ZC+12,ZH*ZR+12,8);g.lineWidth=6;g.strokeStyle=mixc([170,200,240],[92,38,18],k);glow(k>.3?'rgba(255,180,70,.6)':'rgba(150,200,255,.45)',14);g.stroke();noglow()}
function box(k,open=0){const c=mixc([60,78,118],[92,38,18],k);g.fillStyle=c;g.fillRect(BXX-60,GR-58,120,58);line([[BXX-60,GR],[BXX-60,GR-58],[BXX+60,GR-58],[BXX+60,GR]],5,mixc([170,200,240],[255,226,170],k));
 at(BXX-64,GR-62,1,-1.9*open,()=>{g.fillStyle=mixc([80,100,145],[120,52,26],k);g.fillRect(0,-12,128,14)});dot(BXX,GR-30,11,'#ffcf6a')}
const HEAD={hl:[-30,-232],hr:[34,-232],el:-1,er:1};
function topS(t){ground(t,0);easel(0,[]);const d=S(t,12.6,15),dump=S(t,9.6,10.1);box(0,dump);
 if(t>9.7){for(let i=0;i<14;i++){const q=S(t,9.7+i*.02,10.5+i*.02),a=rnd(i)*3.14+.1,r=80+150*rnd(i+9),x=BXX+Math.cos(a)*r*q*(i%2?1:-1)*.9,y=GR-60+(-80*Math.sin(q*3.14))+(q*50)+8*rnd(i+2);at(x,Math.min(y,GR-10),1,q*3*rnd(i+5),()=>{g.globalAlpha=.9;g.fillStyle=['#e0744a','#ffcf6a','#3b2a6e','#4a2a3a'][i%4];g.fillRect(-14,-12,28,24);g.globalAlpha=1})}}
 let o={...DEF,tilt:-.2};if(t>1.6)o=mixP(o,{...DEF,tilt:.35,lean:-.05,hl:[-20,-92],hr:[26,-92]},S(t,1.6,2.2));
 if(t>9.2)o=mixP(o,{...DEF,lean:-.45,cr:22,hl:[-90,-70],hr:[-74,-90],tilt:-.3},S(t,9.2,9.7));if(t>10.2)o=mixP(o,HEAD,S(t,10.2,10.6));if(t>11.6)o=mixP(o,{...SIT,hl:[36,-86],hr:[44,-80]},S(t,11.8,12.6));
 fig({...o,x:PX,y:GR+2,s:.8,dim:d*.8});
 for(const[a,s]of[[2.3,'NEXT WEEK…'],[4.9,'WHEN I HAVE TIME…'],[7.4,'NEXT WEEK…']]){const e=S(t,a,a+.3)*(1-S(t,a+1.6,a+1.9));if(e>0){g.globalAlpha=e;txt(s,PX,GR-254,28,'#9fc4ea',2);g.globalAlpha=1}}
 const w=S(t,10.5,10.8)*(1-S(t,11.8,12.1));if(w>0){g.globalAlpha=w;txt('TOO MUCH!',PX,GR-290,30,'#ff8a7a',2);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'WAITS FOR A FREE WEEK',RED)}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);const placed=[];let reach=0,fly=null;
 ORD.forEach((j,i)=>{const b=PT(i);if(t>=b+.45)placed.push(j);else if(t>b){const q=sm((t-b)/.45),[sx,sy]=slot(j);fly=[lerp(PX+50,sx+ZW/2,q),lerp(GR-170,sy+ZH/2,q)-70*Math.sin(q*3.14),j]}reach=Math.max(reach,S(t,b-.3,b-.05)*(1-S(t,b+.05,b+.3)))});
 easel(k,placed);box(k,S(t,1.6,2));if(fly)mini(...fly);
 let o={...DEF,tilt:-.2};if(t>1.6&&t<12.1)o=mixP({...DEF,lean:.05,tilt:.2,hl:[-20,-92],hr:[40,-120],er:-1},{...DEF,lean:.1,hl:[-20,-92],hr:[70,-180],er:-1,tilt:-.2},reach);
 if(t>=12.1)o=mixP(o,cheer(t),S(t,12.1,12.5));fig({...o,x:PX,y:GR+2,s:.8,k});
 const done=S(t,11.9,12.4);if(done>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35*done*(1-S(t,13,14.5));g.fillStyle='#ffd36a';g.fillRect(ZX,ZY,ZW*ZC,ZH*ZR);g.restore()}
 burst(t,12.2,ZX+190,ZY+132,34,300);motes(t,k);lab(t,0,'ONE PIECE A DAY',GOLD,540,null,k,1)}
go({title:'SAME GOAL. SAME PUZZLE.',clock:[[1.6,'DAY 1'],[PT(4),'DAY 5'],[PT(9),'DAY 10'],[PT(14),'DAY 15'],[PT(19),'DAY 20']],c1:'NO FREE WEEK CAME.',c2:'ONE PIECE A DAY DID.',csize2:66,q:['ARE YOU WAITING','OR PLACING PIECES?']});
