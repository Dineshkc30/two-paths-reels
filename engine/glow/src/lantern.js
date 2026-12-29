window.SUNX=560;const V=190,END=V*(12-1.6),sc=t=>V*(cl(t,1.6,12)-1.6);
const lant=(on)=>(A,B)=>{const[x,y]=B;line([[x,y],[x,y+14]],4,'#cfa566');glow('rgba(255,200,90,1)',on?46:0);g.fillStyle=on?'#ffe08a':'#51607e';g.beginPath();g.roundRect(x-13,y+14,26,34,6);g.fill();noglow();line([[x-14,y+14],[x+14,y+14]],6,'#b9803e');line([[x-14,y+49],[x+14,y+49]],6,'#b9803e')};
function light(x,y,r,a,sq=1){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,sq);const G=g.createRadialGradient(0,0,4,0,0,r);G.addColorStop(0,`rgba(255,206,110,${.75*a})`);G.addColorStop(.4,`rgba(240,150,50,${.28*a})`);G.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=G;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function post(x,on){line([[x,GR],[x,GR-214]],9,'#3c4c70');line([[x,GR-212],[x+34,GR-212]],8,'#3c4c70');if(on>0)glow('rgba(255,206,100,1)',40*on);dot(x+34,GR-196,15,mixc([70,84,116],[255,228,150],on));noglow();light(x+34,GR-190,210,on*.8)}
function house(x,k,open){g.fillStyle=mixc([44,56,92],[150,84,64],k);g.fillRect(x-110,GR-170,220,170);g.beginPath();g.moveTo(x-140,GR-164);g.lineTo(x,GR-262);g.lineTo(x+140,GR-164);g.closePath();g.fillStyle=mixc([82,44,66],[188,82,60],k);g.fill();glow('rgba(255,210,110,1)',34);g.fillStyle='#ffdf8c';g.fillRect(x+26,GR-134,54,50);g.fillRect(x-70,GR-108,58,108);noglow();g.fillStyle=mixc([96,60,52],[120,66,48],k);g.fillRect(x-70,GR-108,58*(1-.8*open),108);line([[x+53,GR-134],[x+53,GR-84]],4,'#8a5a30');line([[x+26,GR-109],[x+80,GR-109]],4,'#8a5a30')}
function dark(a){g.fillStyle=`rgba(2,4,12,${a})`;g.fillRect(0,0,1080,PH)}
function topS(t){ground(t,0);for(let i=0;i<2;i++)post(640+i*330,0);dark(.5);const d=S(t,12.6,15),sit=S(t,8.6,9.4),look=S(t,2,2.5)*(1-S(t,4.6,5))+S(t,6,6.4)*(1-S(t,8,8.4));
 let o=mixP({hr:[36,-110],hl:[-26,-95]},{hr:[44,-216],hl:[-20,-100],lean:.22,tilt:.6,er:-1},look);o=mixP(o,SIT,sit);fig({...o,x:300,y:GR+2,s:.98,dim:.25+.6*d});
 if(sit<.5)at(300+70,GR-50,1,0,()=>{});at(398,GR-50,1,0,()=>lant(false)(0,[0,0]));dimTop(t,14.6);lab(t,0,"WAITS TO SEE THE WHOLE WAY",RED)}
function bottom(t){const k=S(t,12.4,15.2),s=sc(t);ground(t,k,s);const X0=330;for(let i=0;i<8;i++){const x=640+i*330-s;if(x>-120&&x<1240&&i<6){const pass=1.6+(640+i*330-X0-60)/V;post(x,S(t,pass,pass+.35)*(1-.6*k))}}
 const hx=800+END-s;if(hx<1300)house(hx,k,S(t,12.6,13.2));dark(.38*(1-k));
 const on=S(t,.9,1.3);const mv=t>1.6&&t<12;let o=mv?walk(t*7.4,40):{};o={...o,hr:[56,-128]};if(t>12)o=mixP({hr:[56,-128]},{hl:[-62,-222-8*Math.sin(t*7)],hr:[56,-128],el:-1},S(t,13.2,13.7));
 light(X0+56,GR-80,300,on*(1-.6*k));light(X0+90,GR+20,330,on*.8*(1-k),.22);fig({...o,x:X0,y:GR+2,s:.98,k:Math.max(k,.02),hold:lant(on>.5)});if(hx<1300){light(hx,GR-90,260,1-k*.5)}
 const fr=S(t,13.1,13.6);if(fr>0){g.globalAlpha=fr;fig({x:hx-150,y:GR+2,s:.86,k,dress:-1,...face(cheer(t),-1)});g.globalAlpha=1}
 motes(t,k);lab(t,0,'LIGHTS THE NEXT STEP',GOLD,540,null,k,1)}
go({title:'SAME DARK ROAD.',clock:[[1.6,'NIGHT 1'],[4.2,'NIGHT 10'],[6.8,'NIGHT 50'],[9.4,'NIGHT 100'],[12.3,'MORNING']],c1:"DON'T WAIT FOR THE MAP.",csize:58,c2:'TAKE THE NEXT STEP.',csize2:62,q:['WHAT ARE YOU STILL','WAITING FOR?']});
