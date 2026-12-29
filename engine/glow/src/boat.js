function hullPath(){g.beginPath();g.moveTo(-205,-62);g.quadraticCurveTo(0,-44,225,-82);g.quadraticCurveTo(205,30,140,60);g.lineTo(-150,60);g.quadraticCurveTo(-196,30,-205,-62);g.closePath()}
function boat(o){const{x,y,r,L,jets,sail=0,k=0,t,who,patch=0,dim=0}=o;at(x,y,1,r,()=>{
 const wood=mixc(mixcA([150,108,66],[70,72,84],dim),[214,150,70],k*.8);
 // mast and sail
 line([[-98,50],[-98,-285]],11,wood);
 if(sail>0){const h=lerp(20,236,sail),b=26*Math.sin(t*1.7)+58*sail;g.beginPath();g.moveTo(-90,-278);g.quadraticCurveTo(-90+b+70*sail,-278+h*.55,-90+178*sail,-278+h);g.quadraticCurveTo(0,-278+h+14,-90,-278+h);g.closePath();const G=g.createLinearGradient(-90,0,110,0);G.addColorStop(0,mixc([200,214,235],[255,150,66],k));G.addColorStop(1,mixc([244,248,255],[222,84,44],k));glow(k>.3?'rgba(255,190,70,.8)':'rgba(190,220,255,.5)',34);g.fillStyle=G;g.fill();noglow();g.strokeStyle='rgba(90,60,30,.35)';g.lineWidth=3;for(const q of[.35,.68]){g.beginPath();g.moveTo(-90,-278+h*q);g.quadraticCurveTo(-30,-270+h*q,-90+(120*q+68)*sail*.98,-272+h*q);g.stroke()}}
 else line([[-112,-262],[-108,-120]],19,mixc([120,132,155],[70,76,92],dim));
 hullPath();g.fillStyle='rgba(16,14,22,.93)';g.fill();
 g.save();hullPath();g.clip();g.strokeStyle='rgba(150,110,70,.20)';g.lineWidth=4;for(const X of[-140,-70,0,70,140]){g.beginPath();g.moveTo(X*1.12,-90);g.lineTo(X,60);g.stroke()}g.restore();
 if(patch>0)at(95,47,1,0,()=>{g.fillStyle='#e0a458';glow('rgba(255,190,80,.8)',12*patch);g.fillRect(-36*patch,-9,72*patch,13);noglow();for(const q of[-24,24])dot(q*patch,-3,3.5,'#5a3a1c')});
 who&&who();
 // leaks
 for(const[X,p]of jets)if(p>0){glow('rgba(110,200,255,.9)',18);for(let i=0;i<4;i++){const H=(118+18*Math.sin(t*21+i*2))*p*(1-i*.15),W=(i-1.5)*17*p;g.beginPath();g.moveTo(X,54);g.quadraticCurveTo(X+W*.7,54-H*1.5,X+W*2.1,54-H*.15);g.lineWidth=8*p+2;g.lineCap='round';g.strokeStyle=i%2?'#c9efff':'#63bdf5';g.stroke()}for(let i=0;i<9;i++){const q=(t*1.7+i/9)%1,vx=(rnd(i+X)-.5)*120*p;dot(X+vx*q,54-(330*q-330*q*q)*p*(.8+.5*rnd(i)),5*(1-q*.5),'#d9f4ff')}noglow()}
 // water in the hull
 if(L>0){g.save();hullPath();g.clip();const wy=56-L*116;g.beginPath();g.moveTo(-230,70);for(let X=-230;X<=240;X+=12)g.lineTo(X,wy-X*Math.tan(r)+4.5*Math.sin(X*.04+t*7)+2.5*Math.sin(X*.09-t*11));g.lineTo(240,70);g.closePath();const G=g.createLinearGradient(0,wy,0,60);G.addColorStop(0,'rgba(70,170,240,.80)');G.addColorStop(1,'rgba(20,80,160,.72)');g.fillStyle=G;g.fill();g.lineWidth=5;g.strokeStyle='#a9e2ff';g.stroke();g.restore()}
 hullPath();g.lineWidth=11;g.lineJoin='round';g.strokeStyle=wood;glow(k>.3?'rgba(255,180,70,.7)':'rgba(190,140,80,.35)',16);g.stroke();noglow()})}
function lighthouse(t,x,s,k){at(x,SEA+6,s,0,()=>{g.save();g.globalCompositeOperation='lighter';const a=Math.sin(t*.9)*.22;for(const d of[Math.PI+a]){const G=g.createRadialGradient(0,-222,5,0,-222,620);G.addColorStop(0,`rgba(255,220,130,${.5*(1-k*.6)})`);G.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=G;g.beginPath();g.moveTo(0,-222);g.arc(0,-222,620,d-.09,d+.09);g.fill()}g.restore();
 g.beginPath();g.moveTo(-125,14);g.quadraticCurveTo(-90,-40,-30,-44);g.quadraticCurveTo(50,-62,160,14);g.closePath();g.fillStyle=mixc([18,26,44],[86,48,34],k);g.fill();
 g.beginPath();g.moveTo(-27,-42);g.lineTo(-17,-200);g.lineTo(17,-200);g.lineTo(27,-42);g.closePath();g.fillStyle=mixc([205,214,230],[255,236,200],k);g.fill();g.save();g.clip();g.fillStyle=mixc([150,52,60],[214,84,50],k);g.fillRect(-40,-92,80,30);g.fillRect(-40,-156,80,30);g.restore();
 g.fillStyle='#262b3a';g.fillRect(-25,-206,50,8);glow('rgba(255,214,110,1)',44);g.fillStyle='#ffe9a6';g.fillRect(-13,-234,26,28);noglow();g.beginPath();g.moveTo(-20,-234);g.lineTo(0,-258);g.lineTo(20,-234);g.fillStyle='#262b3a';g.fill()})}
function bucket(x,y,r,full,dim=0){at(x,y,1,r,()=>{g.beginPath();g.moveTo(-23,-20);g.lineTo(23,-20);g.lineTo(17,22);g.lineTo(-17,22);g.closePath();g.fillStyle=mixc([176,190,212],[96,106,126],dim);g.fill();g.lineWidth=4;g.strokeStyle='#5d6a82';g.stroke();g.beginPath();g.ellipse(0,-20,23,6,0,0,7);g.fillStyle=full?'#7fd0ff':'#39445a';g.fill();g.stroke()})}
// bailing: returns pose + water throws. ph = running phase, rate = cycles/s
function bail(ph,rate,amp=1){const p=ph%1,u=p<.42?sm(p/.42):p<.58?1:1-sm((p-.58)/.42),a=Math.sin(u*Math.PI)*34;const hx=lerp(64,-66,u)+a,hy=lerp(-26,-178,u);return{cr:lerp(44,2,u)*amp,lean:lerp(.95,-.38,u),hl:[hx-14,hy],hr:[hx+16,hy+3],fl:[-30,0],fr:[28,0],b:{u,r:p>=.36&&p<.75?lerp(0,-2.1,S(p,.36,.46))*(1-S(p,.62,.75)):0,full:p<.42&&p>.04}}}
function throws(ph,rate,X,Y,scale=1){glow('rgba(120,205,255,.9)',12);for(let n=Math.floor(ph)-2;n<=Math.floor(ph);n++){if(n<0)continue;const q=(ph-n-.4)/rate;if(q<0||q>.85)continue;for(let i=0;i<13;i++){const vx=-(170+rnd(n*13+i)*150),vy=-(210+rnd(n*7+i+3)*170),x=X-62+vx*q,y=Y-172+vy*q+620*q*q;if(y<SEA+22)dot(x,y,(11-7*rnd(i+n))*(1-q*.5)*scale,i%3?'#7fcdf8':'#d8f3ff')}}noglow()}
// ---------- top story
const phTop=t=>{const a=t-1.5;if(a<0)return 0;const f=u=>u<4?u*1.0:4+(u-4)+.17*(u-4)**2;return f(Math.min(a,10.7))};
const rtTop=t=>t<5.5?1:1+.34*(t-5.5);
function topS(t){const k=0,x=t<6?lerp(255,560,S(t,1.6,6.4)*.96+.04*P(t,1.6,6.4)):lerp(548,655,S(t,5.6,10.5)),sink=S(t,10.9,13.6),L=t<1.4?.10*P(t,.2,1.4):lerp(.14,.26,P(t,1.4,5))+.24*S(t,5.4,8)+.42*S(t,7.8,10.9)+.1*sink,scr=x*.5+t*6,dim=S(t,12.6,15);
 sky(t,0,scr);lighthouse(t,952,.62,0);seaBack(t,0,scr);
 const y=SEA-22+L*44+wave(x+scr,t,6,1.3)+sink*265,r=.025*Math.sin(t*1.6)+.03*L*Math.sin(t*3.1)+sink*.42;
 const fl=S(t,11.7,12.5),ph=phTop(t),B=bail(ph,rtTop(t));
 const look=t<1.5;const F=look?{cr:6,lean:.35*S(t,.35,.7),hl:[-40+20*S(t,.4,.7),-92],hr:[46,-96-30*S(t,.4,.7)],tilt:.5*S(t,.3,.6)}:B;
 g.globalAlpha=1-.55*sink;
 boat({x,y,r,L,t,dim,jets:[[95,S(t,.12,.32)*(1-sink)],[-55,S(t,5.5,5.8)*(1-sink)],[25,S(t,7.9,8.2)*(1-sink)]],who:()=>{if(fl<=0)fig({...F,x:-10,y:52,hold:look?null:(a,b)=>bucket((a[0]+b[0])/2,a[1]+4,B.b.r,B.b.full)})}});g.globalAlpha=1;
 if(t>1.5&&t<12.4)throws(ph,rtTop(t),x-10,y+52);
 if(t>7&&fl<=0)for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;dot(x+(i-1)*42+18,y-190-46*Math.sin(q*3.14)+30*q,5*(1-q),'#bfe6ff')}
 if(fl>0){const fx=x-70*S(t,11.7,13.4),fy=SEA+wave(fx+scr,t,6,1.3)+58;const jy=-60*Math.sin(Math.PI*fl);g.globalAlpha=1;fig({x:fx,y:fy+jy+118*fl,cr:18,lean:.55,hl:[46,-150],hr:[78,-150],fl:[-34+16*Math.sin(t*5),0],fr:[-8-16*Math.sin(t*5),4],dim:dim*.8,hold:()=>bucket(66,-134,Math.PI+.12*Math.sin(t*2),false,dim)})}
 seaFront(t,0,scr,.62+.2*sink);
 if(t>11.2)for(let i=0;i<16;i++){const q=(t*.8+rnd(i))%1,a=1-S(t,14.5,16.5);g.globalAlpha=.6*a*(1-q);dot(x+60+(rnd(i+5)-.5)*210,PH-q*(PH-SEA-10),4+rnd(i)*6,'#a9dcff')}g.globalAlpha=1;
 const d=.5*S(t,14.6,16.2);if(d){g.fillStyle=`rgba(4,6,12,${d})`;g.fillRect(0,0,1080,PH)}
 g.globalAlpha=S(t,1.5,1.9)*(1-.5*S(t,14.6,16));txt('TOO BUSY TO STOP',540,52,38,'#ff8a7a',3);g.globalAlpha=1}
// ---------- bottom story
const HIT=[...Array(7)].map((_,i)=>3.0+i*.5);
function bottom(t){const k=S(t,12.6,15.6),sail=S(t,9.35,10.2),go=S(t,9.9,16.4),x=lerp(255,285,S(t,1.6,9))+345*go,scr=x*.5+t*6+1250*S(t,9.8,18),hits=HIT.filter(h=>h<=t).length,leak=S(t,.12,.32)*(t<3?1:cl(1-hits/7));
 const L=t<1.4?.10*P(t,.2,1.4):lerp(.14,.44,P(t,1.4,6))*(t<6?1:1)*(1-.93*S(t,6.8,9.2));
 sky(t,k,scr);lighthouse(t,lerp(952,985,go),lerp(.62,1.02,go),k);seaBack(t,k,scr);
 const y=SEA-22+L*44+wave(x+scr,t,6,1.3),r=.025*Math.sin(t*1.6+.4)-.045*S(t,10,11)*(1-.4*S(t,15,17));
 let F,hold=null,fx=-10,B=null;const kn=S(t,1.6,2.1)*(1-S(t,6.25,6.65));
 if(t<1.6)F={cr:6,lean:.35*S(t,.35,.7),hl:[-40+20*S(t,.4,.7),-92],hr:[46,-96-30*S(t,.4,.7)],tilt:.5*S(t,.3,.6)};
 else if(t<6.65){let up=0;if(t>2.4&&t<6.1){const nxt=HIT.find(h=>h>=t),d=nxt?nxt-t:9;up=d>5?0:d<.12?d/.12:1-S(d,.22,.5);up=cl(up)}
  fx=lerp(-10,2,kn);F={cr:50*kn,lean:lerp(.3,.82,kn)-.28*up*kn,hl:[lerp(-20,74,kn),lerp(-92,-16,kn)],hr:[lerp(46,lerp(98,40,up),kn),lerp(-120,lerp(-26,-176,up),kn)],fl:[-20-44*kn,0],fr:[20+18*kn,0],tilt:.4};
  hold=(a,b)=>{if(t>2)at(b[0],b[1],S(t,2,2.3)*(1-S(t,6.2,6.4)),lerp(.35,-.75,up),()=>{line([[0,14],[0,-34]],8,'#c98f4e');g.fillStyle='#cfd9ea';g.fillRect(-13,-52,40,21)})}}
 else if(t<9.2){const ph=(t-6.65)*1.18;B=bail(ph,1.18);const e=S(t,6.65,6.9)*(1-S(t,8.95,9.2));F=B;hold=(a,b)=>{if(e>.05)bucket((a[0]+b[0])/2,a[1]+4,B.b.r,B.b.full)}}
 else{const pull=t<10.3,q=(t-9.2)*3.2%1,hoist=S(t,9.2,9.45)*(1-S(t,10.15,10.5)),win=S(t,15.2,15.9);const yy=pull?-190+80*Math.abs(Math.sin(t*7)):0;
  F={lean:lerp(lerp(.06,-.35,hoist),0,win),hl:[lerp(lerp(-34,-58,hoist),-86,win),lerp(lerp(-92,yy,hoist),-226-6*Math.sin(t*3),win)],hr:[lerp(lerp(40,-46,hoist),86,win),lerp(lerp(-100,yy+44,hoist),-226+6*Math.sin(t*3),win)],fl:[-24,0],fr:[24,0]};if(t>10.4&&t<15.2)F.hr=[lerp(40,82,S(t,10.5,11)),lerp(-100,-186,S(t,10.5,11)*(1-S(t,14.6,15.2)*.2))]}
 boat({x,y,r,L,t,k,sail,patch:S(t,2.25,2.6),jets:[[95,leak]],who:()=>fig({...F,x:fx+(t>9.2?lerp(0,48,S(t,10.3,11)):0),y:52,k:Math.max(k,.55*S(t,6,6.4)*(1-S(t,7,8))),hold})});
 if(B)throws((t-6.65)*1.18,1.18,x-10,y+52,1.05);
 for(const h of HIT){const q=(t-h)/.32;if(q>=0&&q<1){const big=h==HIT[6]?2.1:1;g.globalAlpha=1-q;glow('rgba(255,190,70,1)',20);for(let i=0;i<10;i++){const a=-Math.PI*(i+.5)/10+rnd(i+h)*.2;const R=(24+78*q)*big;line([[x+95+Math.cos(a)*R,y+38+Math.sin(a)*R],[x+95+Math.cos(a)*(R+15*(1-q)*big),y+38+Math.sin(a)*(R+15*(1-q)*big)]],5,'#ffd977')}noglow();g.globalAlpha=1}}
 seaFront(t,k,scr);
 if(go>0&&go<1)for(let i=0;i<12;i++){const q=(t*1.5+i/12)%1;g.globalAlpha=(1-q)*.7*S(t,10,11);dot(x-200-q*150,SEA+34-22*Math.sin(q*3.1)+rnd(i)*12,7*(1-q),mixc([200,235,255],[255,232,170],k))}g.globalAlpha=1;
 if(k>0)for(let i=0;i<34;i++){const q=(t*.12+rnd(i))%1;g.globalAlpha=k*Math.sin(q*3.14)*.85;glow('#ffc65c',10);dot(rnd(i+40)*1080+20*Math.sin(t+i),PH-q*PH,2+rnd(i+3)*3.5,'#ffe7a8')}noglow();g.globalAlpha=1;
 g.globalAlpha=S(t,1.8,2.2);txt('STOPPED TO FIX IT',540,52,38,mixc([255,214,110],[255,255,255],k),3,'rgba(255,170,50,.8)');g.globalAlpha=1}
window.DUR=23.6;window.renderAt=t=>compose(t,{top:topS,bottom,title:'SAME BOAT. SAME LEAK.',clock:[[1.5,'HOUR 1'],[3.6,'HOUR 2'],[5.6,'HOUR 4'],[7.8,'HOUR 6'],[10,'HOUR 8'],[12.6,'SUNRISE']],dawn:[12.6,15.6],close:15.3,c1:"BEING BUSY ISN'T",c2:'MOVING FORWARD.',end:20,q:['WHAT LEAK HAVE YOU','BEEN IGNORING?']});
