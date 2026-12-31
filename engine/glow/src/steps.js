window.SUNX=900;window.MOONX=640;const WX=760,WT=GR-260,BW=64,BH=52,SC=.62,COLX=c=>WX-BW*(5-c);
const BLK=[];for(let r=0;r<5;r++)for(let c=r;c<5;c++)BLK.push([c,r]);const BT=i=>1.9+i*.68;
function stone(x,y,k,a=1){g.globalAlpha=a;g.beginPath();g.roundRect(x+2,y+2,BW-4,BH-4,6);g.fillStyle=mixc([70,88,128],[92,38,18],k);g.fill();g.lineWidth=4;g.strokeStyle=mixc([180,208,245],[255,226,170],k);glow(k>.3?'rgba(255,180,70,.7)':'rgba(150,200,255,.45)',12);g.stroke();noglow();g.globalAlpha=1}
function wall(k){g.fillStyle=mixc([28,40,70],[120,62,44],k);g.fillRect(WX,WT,400,GR-WT+2);const lc=mixc([60,80,120],[160,96,70],k);for(let r=0;r<5;r++){const y=WT+r*BH;line([[WX,y],[1090,y]],3,lc);for(let x=WX+(r%2)*40+40;x<1090;x+=80)line([[x,y],[x,y+BH]],3,lc)}line([[WX,GR],[WX,WT],[1090,WT]],6,mixc([170,200,240],[255,226,170],k))}
function pile(k){stone(120,GR-BH,k);stone(184,GR-BH,k);stone(152,GR-2*BH,k)}
const hS=x=>{let h=0;for(let c=0;c<5;c++)h=Math.max(h,BH*(c+1)*cl((x-(COLX(c)-24))/16));return h};
function topS(t){ground(t,0);wall(0);pile(0);const d=S(t,12.6,15),on=t>2.4&&t<11.8,ph=on?(t-2.4)/1.0:0,p=on?ph%1:0,wx=lerp(300,650,S(t,1.6,2.4)),jh=lerp(80,30,P(t,1.8,11.8));
 const air=p<.5?Math.sin(p/.5*Math.PI):0,crouch=p>=.5&&p<.7?Math.sin((p-.5)/.2*Math.PI):0;let o={...DEF,hl:[-26,-95],hr:[30,-95]};
 if(t>1.6&&t<=2.4)o={...walk(t*9,30),lean:.15};if(on)o=mixP({...DEF,cr:30*crouch,lean:.15,hl:[-10,-110+40*crouch],hr:[10,-110+40*crouch]},{lean:-.05,hl:[22,-266],hr:[46,-264],el:-1,er:1,fl:[-10,6],fr:[16,10],tilt:-.6},air);
 if(t>11.8)o=mixP({...DEF,lean:.25,cr:14,hl:[20,-70],hr:[40,-70],tilt:.6},{...SIT,hl:[36,-80],hr:[44,-76]},S(t,12.4,13.2));
 if(t<1.6)o={...DEF,lean:.1,tilt:-.3};fig({...o,x:wx,y:GR+2-jh*air,s:SC,dim:d*.8});
 if(on&&p>.5&&p<.75){g.globalAlpha=(.75-p)*3;for(let i=0;i<5;i++)dot(wx+(i-2)*22,GR-6-10*rnd(i+Math.floor(ph)),5,'#aebbd2');g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'JUMPS AT IT DAILY',RED,280)}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);wall(k);pile(k);let reach=0;
 BLK.forEach(([c,r],i)=>{const b=BT(i),x=COLX(c),y=GR-BH*(r+1);if(t>=b+.45)stone(x,y,k);else if(t>b){const q=sm((t-b)/.45);stone(lerp(320,x,q),lerp(GR-170,y,q)-80*Math.sin(q*3.14),k)}reach=Math.max(reach,S(t,b-.3,b-.05)*(1-S(t,b+.05,b+.3)))});
 const cw=S(t,12.2,14.6),x=lerp(300,900,cw),y=GR+2-hS(x);let o={...DEF,lean:.1,tilt:-.3};
 if(t>1.6&&t<12)o=mixP({...DEF,lean:.35,cr:20,hl:[40,-60],hr:[60,-60]},{lean:.05,hl:[40,-170],hr:[66,-176],el:-1,er:-1},reach);
 if(t>=12&&cw<.02)o=mixP(o,DEF,S(t,12,12.2));if(cw>0&&cw<1)o={...walk(t*9,30),lean:.2};if(cw>=1)o=cheer(t);
 fig({...o,x,y,s:SC,k});burst(t,14.6,900,WT-120,30,240);motes(t,k);lab(t,0,'ADDS ONE STONE A DAY',GOLD,300,null,k,1)}
go({title:'SAME WALL. TOO HIGH.',clock:[[1.6,'DAY 1'],[BT(4),'DAY 5'],[BT(9),'DAY 10'],[BT(14),'DAY 15']],c1:'BIG LEAPS FAIL.',c2:'SMALL STEPS CLIMB.',q:['ARE YOU JUMPING','OR BUILDING STEPS?']});
