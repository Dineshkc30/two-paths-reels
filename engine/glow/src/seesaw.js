window.SUNX=880;const PX=540,PY=GR-92,HL=270,AMAX=Math.asin(78/HL);
function saw(a,k){const c=mixc([150,120,110],[214,140,80],k);g.beginPath();g.moveTo(PX-44,GR);g.lineTo(PX,PY);g.lineTo(PX+44,GR);g.closePath();g.fillStyle=mixc([60,76,118],[150,84,56],k);g.fill();
 const ca=Math.cos(a),sa=Math.sin(a);glow('rgba(255,200,110,.5)',12);line([[PX-HL*ca,PY+HL*sa],[PX+HL*ca,PY-HL*sa]],14,c);noglow();
 for(const s of[-1,1]){const ex=PX+s*(HL-46)*ca,ey=PY-s*(HL-46)*sa;line([[ex,ey],[ex+s*-6,ey-40]],7,c);line([[ex+s*-14,ey-40],[ex+s*2,ey-40]],7,c)}dot(PX,PY,9,'#cfdcf2')}
// seat point of each end (s=-1 left, 1 right)
const seat=(a,s)=>[PX+s*(HL-12)*Math.cos(a),PY-s*(HL-12)*Math.sin(a)-10];
function rider(a,s,o){const[sx,sy]=seat(a,s),SC=.9,hy=(sy-GR+4)/SC,cr=hy+98,d=s<0?1:-1;
 let p={cr,lean:.18,tilt:.6,hl:[40,hy-44],hr:[54,hy-48],fl:[48,hy+96],fr:[70,hy+92],...(o.p||{})};if(o.cross)p={...p,hl:[26,hy-68],hr:[-10,hy-66],el:-1,er:1,tilt:-.35,lean:.02,...(o.p||{})};
 if(o.push)p.fl=[14,0],p.fr=[38,0];if(o.cheer){const c=cheer(o.t);p={...p,hl:[-50,hy-136-6*Math.sin(o.t*4)],hr:[60,hy-136+6*Math.sin(o.t*4)],el:-1,er:1}}
 p.fl=[p.fl[0],Math.min(0,p.fl[1])];p.fr=[p.fr[0],Math.min(0,p.fr[1])];fig({...(d>0?p:face(p,-1)),x:sx,y:GR+2,s:SC,k:o.k,dim:o.dim,dress:s>0?-1:0})}
function topS(t){ground(t,0);const dm=S(t,12.6,15),a=-AMAX,tp=t>1.6;saw(a,0);
 const sw=Math.sin(t*2.2)*.5+.5,lk=S(t,5,5.4)*(1-S(t,6.2,6.6));
 const hyL=(seat(a,-1)[1]-GR+4)/.9;rider(a,-1,{cross:tp,dim:dm*.8,p:tp?{tilt:-.35+.5*lk,fl:[40+18*sw,hyL+96],fr:[62+16*sw,hyL+92]}:{}});rider(a,1,{cross:tp,dim:dm*.8,p:tp?{tilt:-.4+.1*Math.sin(t*1.3)}:{}});
 if(tp&&t<12.4){const q=((t-1.6)/2.7)%1;g.globalAlpha=Math.sin(q*3.14)*.8;txt('...',PX,PY-190-20*q,60,'#ff9a8a',4);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'WAITS FOR THE OTHER',RED)}
function bottom(t){const k=S(t,12.5,15.3);ground(t,k);const T=t-1.6,on=t>1.6,ph=on?T*2*Math.PI/1.8:0,amp=on?AMAX*S(T,0,.6):AMAX,a=on?-amp*Math.cos(ph):-AMAX;saw(a,k);
 const low=Math.cos(ph)>.85;rider(a,-1,{k,push:on&&Math.cos(ph)>.8,cheer:t>12.8&&Math.sin(ph)>0,t});rider(a,1,{k,push:on&&Math.cos(ph)<-.8,cheer:t>12.8&&Math.sin(ph)<0,t});
 if(on)for(const s of[-1,1]){const c=s<0?Math.cos(ph):-Math.cos(ph);if(c>.97){const[sx]=seat(a,s);burst(t,t-.05,sx,GR,6,50,['#fff','#ffd9a0'],.3)}}
 hearts(t,4,20,PX,PY-170);burst(t,12.5,PX,PY-150,30,280);motes(t,k);lab(t,0,'TAKES TURNS PUSHING',GOLD,540,null,k,1)}
go({title:'SAME SEESAW.',clock:[[1.6,'DAY 1'],[4.2,'MONTH 3'],[6.8,'YEAR 1'],[9.4,'YEAR 3'],[12.4,'YEAR 5']],c1:'LOVE ONLY MOVES',csize:66,c2:'WHEN YOU BOTH PUSH.',csize2:62,q:['WHO PUSHES MORE:','YOU OR THEM?']});
