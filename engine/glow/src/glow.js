const C=document.getElementById('c'),g=C.getContext('2d');const PH=540,SEA=400,Y1=360,Y2=920;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},P=(t,a,b)=>cl((t-a)/(b-a)),S=(t,a,b)=>sm(P(t,a,b));
const rnd=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const mixc=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k)))})`;
const glow=(c,b)=>{g.shadowColor=c;g.shadowBlur=b},noglow=()=>{g.shadowBlur=0;g.shadowColor='transparent'};
function at(x,y,s,r,fn){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);fn();g.restore()}
function line(p,w,c){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=c;g.fill()}
function txt(s,x,y,size,c,sp=3,gl){g.font=`900 ${size}px "Segoe UI Black",TwoPaths,"Arial Black",sans-serif`;g.letterSpacing=sp+'px';g.textAlign='center';g.textBaseline='middle';if(gl)glow(gl,26);else glow('rgba(0,0,0,.8)',12);g.fillStyle=c;g.fillText(s,x+sp/2,y);noglow()}
function ik(a,c,l,dir){let dx=c[0]-a[0],dy=c[1]-a[1],d=Math.hypot(dx,dy)||1;const m=2*l-.5;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(cl(d/(2*l),-1,1)),b=Math.atan2(dy,dx)+dir*q;return[a,[a[0]+Math.cos(b)*l,a[1]+Math.sin(b)*l],[a[0]+dx,a[1]+dy]]}
// glowing figure, origin between the feet
function fig(o){const{x,y,cr=0,lean=0,hx=0,hl=[-26,-95],hr=[30,-95],fl=[-20,0],fr=[20,0],tilt=0,k=0,dim=0,s=.92,hold}=o;
 const base=mixc([236,244,255],[255,252,238],k),c=dim?mixc([236,244,255],[96,110,135],dim):base,gc=k>.4?'rgba(255,196,70,.95)':`rgba(150,200,255,${.9*(1-dim)})`;
 at(x,y,s,0,()=>{const hip=[hx,-98+cr],sh=[hx+lean*52,-180+cr+Math.abs(lean)*14],hd=[sh[0]+lean*22+tilt*20,sh[1]-46+Math.abs(lean)*8];
 const L=ik(hip,fl,51,o.kn||-1),R=ik(hip,fr,51,o.kn||-1),A=ik([sh[0],sh[1]+8],hl,47,o.el||1),B=ik([sh[0],sh[1]+8],hr,47,o.er||1);
 if(k>.02){const oc=`rgba(92,38,14,${.75*k})`;line(A,24,oc);line(L,26,oc);line(R,26,oc);line([hip,sh],29,oc);line(B,24,oc);dot(hd[0],hd[1],36,oc)}for(const pass of[0,1]){pass?noglow():glow(gc,30*(1-.6*k));const w=pass?16:18;line(A,w-2,c);line(L,w,c);line(R,w,c);line([hip,sh],w+3,c);if(o.dress){const q=[[sh[0]-13,sh[1]+6],[sh[0]+13,sh[1]+6],[hip[0]+37,hip[1]+36],[hip[0]-37,hip[1]+36]];g.beginPath();q.forEach((z,i)=>i?g.lineTo(...z):g.moveTo(...z));g.closePath();g.fillStyle=c;g.strokeStyle=c;g.lineWidth=8;g.lineJoin='round';g.fill();g.stroke();const f=Math.sign(o.dress)||1;line([[hd[0]-f*22,hd[1]-15],[hd[0]-f*47,hd[1]-13],[hd[0]-f*60,hd[1]+13]],11,c)}if(pass&&hold)hold(A[2],B[2]);line(B,w-2,c);dot(hd[0],hd[1],31,c)}noglow()})}
function mixcA(a,b,k){return a.map((v,i)=>lerp(v,b[i],k))}
const wave=(x,t,a,sp)=>a*Math.sin(x*.011+t*sp)+a*.5*Math.sin(x*.023-t*sp*1.4);
function sky(t,k,scr,dim){let G=g.createLinearGradient(0,0,0,SEA);G.addColorStop(0,mixc([5,8,20],[70,40,52],k));G.addColorStop(.6,mixc([11,20,44],[196,104,48],k));G.addColorStop(1,mixc([22,40,76],[255,206,104],k));g.fillStyle=G;g.fillRect(0,0,1080,PH);
 for(let i=0;i<60;i++){g.globalAlpha=(1-k)*(.35+.45*Math.sin(t*2+i*1.7)**2);dot((rnd(i)*1100-scr*.03+1100)%1100,rnd(i+99)*300,1.3+rnd(i+7)*1.9,'#dce9ff')}g.globalAlpha=1;
 g.globalAlpha=1-k;glow('rgba(190,215,255,.9)',50);dot(window.MOONX||860,112,34,'#e9f1ff');noglow();g.globalAlpha=1;
 if(k>0){const sx=window.SUNX||850,sy=SEA+30-150*k;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const a=i/16*6.283+t*.07;g.globalAlpha=.13*k;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a)*1300,sy+Math.sin(a)*1300);g.lineTo(sx+Math.cos(a+.17)*1300,sy+Math.sin(a+.17)*1300);g.fillStyle='#ffc65c';g.fill()}g.globalAlpha=1;const R=g.createRadialGradient(sx,sy,10,sx,sy,430);R.addColorStop(0,`rgba(255,236,170,${.95*k})`);R.addColorStop(.25,`rgba(255,190,80,${.55*k})`);R.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=R;g.fillRect(0,0,1080,PH);g.restore();dot(sx,sy,62,'#fff3c4')}
 for(const[h,sp,c1,c2,o]of[[95,.10,[17,29,56],[176,92,52],3],[60,.2,[12,21,43],[128,64,44],17]]){g.beginPath();g.moveTo(-10,SEA+10);for(let i=0;i<=14;i++){const n=i+Math.floor(scr*sp/90),X=i*90-(scr*sp%90)-60;g.lineTo(X,SEA-h*(.35+.75*rnd(n+o)))}g.lineTo(1100,SEA+10);g.fillStyle=mixc(c1,c2,k);g.fill()}}
function seaBack(t,k,scr){const G=g.createLinearGradient(0,SEA-10,0,PH);G.addColorStop(0,mixc([20,62,108],[232,150,66],k));G.addColorStop(.5,mixc([11,36,70],[128,72,54],k));G.addColorStop(1,mixc([5,15,34],[48,30,44],k));g.beginPath();g.moveTo(0,PH);for(let x=0;x<=1080;x+=12)g.lineTo(x,SEA+wave(x+scr,t,6,1.3));g.lineTo(1080,PH);g.fillStyle=G;g.fill();
 if(k>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const y=SEA+10+i*9,w=(50+i*13)*(.7+.3*Math.sin(t*3+i*2));g.globalAlpha=.32*k*(1-i/18);g.fillStyle='#ffdf90';g.beginPath();g.ellipse((window.SUNX||850)+Math.sin(t*2+i)*10,y,w,3,0,0,7);g.fill()}g.restore()}}
function seaFront(t,k,scr,a=.62){for(const[off,am,al,sp]of[[44,8,a,1.7],[84,7,.9,-1.2]]){g.beginPath();g.moveTo(-24,PH+20);for(let x=-24;x<=1104;x+=12)g.lineTo(x,SEA+off+wave(x+scr*1.25+off*9,t,am,sp));g.lineTo(1104,PH+20);g.closePath();g.globalAlpha=al;const G=g.createLinearGradient(0,SEA+off,0,PH);G.addColorStop(0,mixc([19,70,122],[214,126,60],k));G.addColorStop(1,mixc([4,14,32],[52,30,44],k));g.fillStyle=G;g.fill();g.globalAlpha=.75;g.lineWidth=4;g.strokeStyle=mixc([92,172,232],[255,222,140],k);g.stroke();g.globalAlpha=1}}

const pop=(t,a,d=.35)=>{let k=cl((t-a)/d);if(k<=0)return 0;const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
function pillTxt(s,x,y,size,k,bg,fg,gl){if(k<=0)return;at(x,y,k,0,()=>{g.font=`900 ${size}px "Segoe UI Black",TwoPaths,"Arial Black",sans-serif`;g.letterSpacing='2px';const w=g.measureText(s).width+size*1.5;if(gl)glow(gl,34);g.beginPath();g.roundRect(-w/2,-size*.95,w,size*1.9,size*.95);g.fillStyle=bg;g.fill();noglow();g.textAlign="center";g.textBaseline='middle';g.fillStyle=fg;g.fillText(s,1,2)})}
// closing card: a real question for the comments, then a follow button that gets pressed
function endCard(t,T,q1,q2){const e=S(t,T,T+.45);if(e<=0)return;g.fillStyle=`rgba(4,6,13,${.86*e})`;g.fillRect(0,0,1080,1920);
 g.globalAlpha=e;txt(q1,540,470,70,'#fff',1);g.globalAlpha=S(t,T+.25,T+.6);txt(q2,540,562,76,'#ffd36a',1,'rgba(255,176,50,.9)');g.globalAlpha=1;
 pillTxt('Tell me in the comments',540,680,38,pop(t,T+.6),'rgba(130,175,230,.22)','#dcecff');
 const w=t-T,press=S(t,T+1.75,T+1.9)*(1-S(t,T+1.95,T+2.1)),done=t>T+1.92;g.globalAlpha=S(t,T+.2,T+.6);
 fig({x:400,y:1120,s:1.35,k:0,lean:.1+.2*press,hl:[-40,-96],hr:[lerp(66+14*Math.sin(w*9)*(1-S(t,T+1.3,T+1.5)),92,S(t,T+1.3,T+1.75)),lerp(-246,-150,S(t,T+1.3,T+1.75))]});g.globalAlpha=1;
 pillTxt(done?'FOLLOWING':'FOLLOW',700,928,46,pop(t,T+.85)*(1-.1*press),done?'#2fae6e':'#ffcf5a',done?'#fff':'#2a1a05',done?'rgba(60,220,140,.8)':'rgba(255,190,70,.8)');
 const h=(t-T-1.92)/1.4;if(h>0&&h<1)for(let i=0;i<9;i++){g.globalAlpha=1-h;dot(700+(rnd(i)-.5)*300,900-h*(110+140*rnd(i+4)),7+5*rnd(i),i%2?'#ffd36a':'#7ff0b4')}g.globalAlpha=1;
 g.globalAlpha=S(t,T+.7,T+1.1);txt('@twopath.stories',540,1230,48,'#fff',1);txt('One story. Two paths. Every day.',540,1300,34,'#9fc4ea',1);g.globalAlpha=1}
function compose(t,o){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;noglow();const G=g.createLinearGradient(0,0,0,1920);G.addColorStop(0,'#04060d');G.addColorStop(.5,'#070b16');G.addColorStop(1,'#03050a');g.fillStyle=G;g.fillRect(0,0,1080,1920);
 for(const[Y,f]of[[Y1,o.top],[Y2,o.bottom]]){g.save();g.beginPath();g.rect(0,Y,1080,PH);g.clip();g.translate(0,Y);f(t);g.restore()}
 const kk=S(t,...o.dawn);if(kk>0){g.save();g.globalCompositeOperation='lighter';const R=g.createLinearGradient(0,Y2+PH,0,Y2+PH+330);R.addColorStop(0,`rgba(190,104,36,${.42*kk})`);R.addColorStop(1,'rgba(120,60,20,0)');g.fillStyle=R;g.fillRect(0,Y2+PH,1080,330);g.restore()}
 g.fillStyle=mixc([120,150,190],[255,214,120],kk);g.globalAlpha=.8;g.fillRect(0,Y1+PH+7,1080,5);g.globalAlpha=1;
 const e=S(t,o.close,o.close+.6),q=1-S(t,o.close-.4,o.close);
 if(q>0){g.globalAlpha=q;txt(o.title,540,212,o.size||63,'#fff',2);let n=-1;o.clock.forEach((h,i)=>{if(t>=h[0])n=i});if(n>=0){const a=Math.exp(-(t-o.clock[n][0])*8),l=n==o.clock.length-1;at(540,298,1+(o.calm?.06:.25)*a,0,()=>txt(o.clock[n][1],0,0,42,l?'#ffd36a':'#9fc4ea',5,l?'rgba(255,180,60,.9)':null))}g.globalAlpha=1}
 if(e>0){g.globalAlpha=e;txt(o.c1,540,206,o.csize||68,'#fff',2);g.globalAlpha=S(t,o.close+.6,o.close+1.2);txt(o.c2,540,294,o.csize2||72,'#ffd36a',2,'rgba(255,176,50,.9)');g.globalAlpha=1}
 g.globalAlpha=.7;txt('@twopath.stories',540,1512,30,'#dfe8f7',1);if(o.note){g.globalAlpha=.9;txt(o.note,540,1562,27,'#c9d8ee',0)}g.globalAlpha=1;endCard(t,o.end,...o.q)}
function dimTop(t,a){const d=.5*S(t,a,a+1.6);if(d){g.fillStyle=`rgba(4,6,12,${d})`;g.fillRect(0,0,1080,PH)}}
function motes(t,k){if(k>0)for(let i=0;i<34;i++){const q=(t*.12+rnd(i))%1;g.globalAlpha=k*Math.sin(q*3.14)*.85;glow('#ffc65c',10);dot(rnd(i+40)*1080+20*Math.sin(t+i),PH-q*PH,2+rnd(i+3)*3.5,'#ffe7a8')}noglow();g.globalAlpha=1}
function snow(t,a=1,seed=0){for(let i=0;i<46;i++){const q=(t*(.07+.06*rnd(i))+rnd(i+seed+20))%1;g.globalAlpha=a*.75*Math.min(1,4*(1-q));dot((rnd(i+seed)*1120+30*Math.sin(t*.8+i))%1100,q*PH,1.6+rnd(i+8)*3,'#eaf4ff')}g.globalAlpha=1}

document.fonts.load("900 40px TwoPaths","A£").catch(()=>0).then(()=>document.fonts.ready).then(()=>{renderAt(0);window.ready=true});
