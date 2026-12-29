window.SUNX=860;const hug=s=>({hl:[24,-138],hr:[-16,-134],lean:.18,tilt:.5});
function puddles(t,s,a){for(let i=0;i<7;i++){const x=((i*190+rnd(i)*90-s)%1330+1330)%1330-120,q=(t*1.6+rnd(i))%1;g.globalAlpha=.5*a;g.beginPath();g.ellipse(x,GR+26+rnd(i+2)*36,46,7,0,0,7);g.fillStyle='#7fb8f0';g.fill();g.globalAlpha=.6*a*(1-q);g.beginPath();g.ellipse(x,GR+26+rnd(i+2)*36,46*q,7*q,0,0,7);g.strokeStyle='#dff0ff';g.lineWidth=2.5;g.stroke()}g.globalAlpha=1}
function wet(t,x,y,a){for(let i=0;i<4;i++){const q=(t*2.4+i/4)%1;g.globalAlpha=a*(1-q);dot(x-14*q*(i%2?1:-1)+(i-1.5)*9,y-16*Math.sin(q*3.14),3.5,'#bfe2ff')}g.globalAlpha=1}
function topS(t){const stop=S(t,12.2,12.9),s=150*(cl(t,0,12.4));ground(t,0,s);puddles(t,s,1);const w=t*7,he=610,lag=S(t,5,8.6),gone=P(t,9.4,12.2),d=S(t,12.6,15);const sx=lerp(430,270,lag)-420*gone;
 const ux=he+18,uy=GR-268;rain(t,1,[[ux-104,ux+104,uy]],0);
 let she=gone>0?{...face(mixP(walk(w,36),hug(),.0),-1)}:{...walk(w*(1-.0),34-14*lag),...hug()};if(gone>0){she.hl=[-20,-138];she.hr=[16,-134]}
 fig({...she,x:sx,y:GR+2,s:.9,dress:gone>0?-1:1,dim:.12*lag});wet(t,sx,GR-215,1);
 let o=mixP(walk(w),{tilt:-.9,lean:-.06},stop);o.hr=[34,-168];fig({...o,x:he,y:GR+2,s:.98,dim:d*.85});umbrella(he+33,GR-162,ux,uy,108,1);
 dimTop(t,14.6);lab(t,0,'KEEPS IT FOR HIMSELF',RED)}
function bottom(t){const k=S(t,12.5,15.3),s=150*t*1;ground(t,k,s);puddles(t,s,1-k);const w=t*(t<12.5?7:7),he=480,she=600,cl0=1-S(t,12.5,13.1),ux=lerp(630,560,1-cl0),uy=GR-262;rain(t,1-S(t,11.9,12.9),[[ux-112,ux+118,uy]],50);
 const old=S(t,12.7,13.3);let o=walk(w,40-10*old);o.hr=[lerp(62,46,old),lerp(-158,-94,old)];o.lean+=.12*old;let b=walk(w+.5,34-6*old);b.hl=[lerp(-20,-58,old),lerp(-110,-94,old)];b.hr=[30-Math.cos(w)*14,-104];b.lean=.06+.1*old;b.tilt=lerp(-.35,-.5,old);
 if(old>0){g.globalAlpha=old;o.hl=[lerp(-30,-52,old),-98];line([[he-50,GR-96],[he-58+8*Math.cos(w),GR]],9,'#e8566a');dot(he-50,GR-98,7,'#cfdcf2');g.globalAlpha=1}
 fig({...b,x:she,y:GR+2,s:.9,k,dress:1});fig({...o,x:he,y:GR+2,s:.98,k});if(cl0>0)umbrella(he+60,GR-155,ux,uy,118,cl0);wet(t,he-12,GR-186,1-S(t,11.9,12.4));
 hearts(t,5,14,555,GR-300);hearts(t,13.3,20,540,GR-260);motes(t,k);lab(t,0,'GETS WET SO SHE STAYS DRY',GOLD,540,null,k,1)}
go({title:'SAME RAIN. ONE UMBRELLA.',size:56,clock:[[1.6,'YEAR 1'],[4.4,'YEAR 5'],[7,'YEAR 10'],[9.6,'YEAR 20'],[12.4,'40 YEARS LATER']],c1:"LOVE ISN'T BIG WORDS.",csize:62,c2:"IT'S SMALL ACTS.",csize2:70,q:['WHO WOULD STAND IN','THE RAIN FOR YOU?']});
