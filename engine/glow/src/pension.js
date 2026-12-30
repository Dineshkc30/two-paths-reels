window.SUNX=900;window.MOONX=880;const QE=30000-6240,YOU=QE*.05/12*.8,TAXR=QE*.05/12*.2,BOSS=QE*.03/12,TOT=YOU+TAXR+BOSS,RM=.05/12;
const POT=m=>{let b=0,i=0;for(;i<Math.floor(m);i++)b=b*(1+RM)+TOT;return b+(m-Math.floor(m))*TOT},MM=t=>120*P(t,1.6,12.2),PMAX=POT(120),HM=210,PX=620,MX=300,BX=870,NT=24,TT=i=>1.75+i*.44;
function pstack(x,h,k,w=170){if(h<3)return;const n=Math.max(1,Math.round(h/13));for(let j=0;j<n;j++){const y=GR+2-j*h/n;g.fillStyle=j%2?'#e6a634':'#ffcf5a';g.fillRect(x-w/2+3*Math.sin(j*2.1),y-h/n,w,h/n+1);line([[x-w/2+3*Math.sin(j*2.1),y],[x+w/2+3*Math.sin(j*2.1),y]],2.5,'#a86c14')}glow('rgba(255,205,90,.9)',24);g.beginPath();g.ellipse(x,GR+2-h,w/2+1,11,0,0,7);g.fillStyle='#ffe08a';g.fill();noglow()}
function pot(h,k){const c=mixc([150,190,240],[255,236,190],k);g.lineWidth=5;g.strokeStyle=c;g.beginPath();g.moveTo(PX-100,GR+2-HM-20);g.lineTo(PX-100,GR+2);g.lineTo(PX+100,GR+2);g.lineTo(PX+100,GR+2-HM-20);g.stroke();g.fillStyle='rgba(170,210,255,.08)';g.fillRect(PX-100,GR-HM-18,200,HM+20);pstack(PX,h,k);txt('PENSION POT',PX,GR+30,24,'#dcecff',2)}
const arc=(t,a,x0,y0,x1,y1,d=.42,r=16,ht=80)=>{const q=(t-a)/d;if(q>0&&q<1)coinAt(lerp(x0,x1,q),lerp(y0,y1,q*q)-ht*Math.sin(q*3.14),r)};
const CROSS={hl:[26,-150],hr:[-14,-148],el:-1,er:1,tilt:-.1};
function boss(t,o,k,dim){fig({...face(o,-1),x:BX,y:GR+2,k,dim});g.globalAlpha=(1-dim*.6);txt('EMPLOYER',BX,GR-256,22,'#c9d8ee',2);g.globalAlpha=1}
function line3(t,s,c,a){g.globalAlpha=a;txt(s,540,164,27,c,0);g.globalAlpha=1}
function topS(t){ground(t,0);const d=S(t,12.6,15),m=t<1.6?0:MM(t),cash=YOU*m,ch=HM*cash/PMAX;pot(0,0);pstack(MX+110,ch,0,110);if(ch>2){g.globalAlpha=.9;txt('CASH',MX+110,GR+30,24,'#dcecff',2);g.globalAlpha=1}
 let tw=0;for(let i=0;i<NT;i++){const a=TT(i);if(a<12)arc(t,a,MX+40,GR-170,MX+110,GR-ch-14,.36,15,50);tw=Math.max(tw,S(t,a-.2,a)*(1-S(t,a+.05,a+.25)))}
 let o=mixP({hl:[-24,-95],hr:[26,-95]},{hr:[60,-170],hl:[-24,-95],er:-1},tw*(t>1.6&&t<12?1:0));if(t>12.4)o=mixP(o,{hl:[-60,-130],hr:[60,-130],el:-1,er:1,tilt:.3},S(t,12.6,13.1));fig({...o,x:MX,y:GR+2,dim:d*.8});
 boss(t,t<1.6?{}:mixP({},CROSS,S(t,1.6,2)),0,d*.8);dimTop(t,14.6);lab(t,0,'OPTS OUT',RED,540,gbp(cash)+' kept');
 line3(t,'KEEPS £79 A MONTH','#dcecff',S(t,2,2.4)*(1-S(t,12.2,12.4)));line3(t,'BOSS ADDED £0','#dcecff',S(t,12.4,12.8))}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);const m=t<1.6?0:MM(t),v=POT(m),h=HM*v/PMAX;pot(h,k);
 let tw=0,bw=0;for(let i=0;i<NT;i++){const a=TT(i);if(a<12){arc(t,a,MX+40,GR-170,PX-20,GR-h-14,.42,15,lerp(90,10,h/HM));arc(t,a+.08,BX-40,GR-170,PX+30,GR-h-14,.42,15,lerp(90,10,h/HM));arc(t,a+.16,PX,196,PX+5,GR-h-14,.3,11,0)}tw=Math.max(tw,S(t,a-.2,a)*(1-S(t,a+.05,a+.25)));bw=Math.max(bw,S(t,a-.12,a+.08)*(1-S(t,a+.13,a+.33)))}
 const on=t>1.6&&t<12;let o=mixP({hl:[-24,-95],hr:[26,-95]},{hr:[60,-170],hl:[-24,-95],er:-1},tw*on);if(t>12.3)o=mixP(o,cheer(t),S(t,12.4,12.9));fig({...o,x:MX,y:GR+2,k});
 let bo=mixP({},{hr:[60,-170],er:-1},bw*on);if(t>12.3)bo=mixP(bo,{hl:[-20,-96],hr:[50,-200],er:-1},S(t,12.4,12.9));boss(t,bo,k,0);
 for(let i=0;i<NT;i++){const a=TT(i)+.16,q=(t-a)/.3;if(a<12.2&&q>0&&q<1){g.globalAlpha=Math.sin(q*3.14);txt('+TAX',PX+62,lerp(196,GR-h-14,q*q),20,'#fff3d6',1);g.globalAlpha=1}}
 burst(t,12.45,PX,GR-h-40,30,260);motes(t,k);lab(t,0,'STAYS IN',GOLD,540,gbp(v)+' pot',k,1);
 line3(t,'YOU £79 + TAX £20 + BOSS £59','#fff3d6',S(t,2,2.4)*(1-S(t,12.2,12.4)));line3(t,'YOU PUT IN THE SAME £9,504','#fff3d6',S(t,12.4,12.8))}
window.INFO={pot:PMAX,you:YOU*120,you_m:YOU,tax_m:TAXR,boss_m:BOSS};
go({title:'SAME £30,000 SALARY.',calm:1,clock:[...Array(10)].map((_,i)=>[1.6+i/9*10.6,'YEAR '+(i+1)]),c1:'YOUR BOSS ADDS TOO.',csize:64,c2:'THINK TWICE.',csize2:76,q:['WOULD YOU OPT OUT','FOR £79 A MONTH?'],note:'Example, 5% growth. Not guaranteed. Not financial advice.'});
