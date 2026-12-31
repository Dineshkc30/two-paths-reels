window.SUNX=820;window.MOONX=820;const PS=.85,WK=.044,vB=t=>t<1.6?150:lerp(150,60,S(t,1.6,8)),vWT=t=>vB(t)*(1-S(t,9.2,10.2)),vMT=t=>150+50*S(t,1.6,2.4);
const ig=(f,t)=>{let s=0;for(let u=0;u<t;u+=.02)s+=f(Math.min(u+.01,t))*Math.min(.02,t-u);return s};
const tired=t=>.12*S(t,3,8);
function topS(t){const d=S(t,12.6,15),scr=ig(vWT,t),mx=470+ig(u=>vMT(u)-vWT(u),t);ground(t,0,scr);
 const stop=S(t,9.2,10.2);let w={...walk(scr*WK),lean:.1+tired(t)};w=mixP(w,{...DEF,lean:.05,tilt:.5,hl:[-20,-92],hr:[24,-92]},stop);w=mixP(w,{...SIT,hl:[36,-86],hr:[44,-80]},S(t,12.4,13.2));
 fig({...w,x:360,y:GR+2,s:PS,dim:d*.8,dress:1});if(mx<1180)fig({...walk((scr+mx)*WK),lean:.12,x:mx,y:GR+2,s:PS,dim:d*.8});
 if(t>10.4&&t<12.6){g.globalAlpha=S(t,10.4,10.8)*(1-S(t,12.2,12.6));txt('WAIT…',360,GR-262,30,'#9fc4ea',2);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'WALKS AHEAD OF HER',RED)}
function bottom(t){const k=S(t,12.5,15.3),scr=ig(vB,t);ground(t,k,scr);const h=S(t,1.7,2.3),W=walk(scr*WK),mxb=lerp(470,460,h),W2=walk((scr+mxb)*WK);
 const wo=mixP({...W,lean:.1+tired(t)},{...W,lean:.1+tired(t),hr:[59,-100]},h),mo=mixP({...W2,lean:.12},{...W2,lean:.1,lean:.12,hl:[-59,-100],tilt:-.3*h},h);
 fig({...wo,x:360,y:GR+2,s:PS,k,dress:1});fig({...mo,x:mxb,y:GR+2,s:PS,k});
 if(h>.95)dot(410,GR+2-100*PS,10,k>.5?'#fff6dc':'#eef4ff');hearts(t,3.2,20,410,GR-240);burst(t,12.6,410,GR-260,30,260);motes(t,k);lab(t,0,'WALKS AT HER PACE',GOLD,540,null,k,1)}
go({title:'SAME ROAD. TWO PACES.',clock:[[1.6,'YEAR 1'],[4,'YEAR 3'],[6.6,'YEAR 5'],[9.2,'YEAR 10'],[12.4,'YEAR 20']],c1:"LOVE ISN'T A RACE.",c2:'WALK AT THEIR PACE.',csize2:66,q:['TAG THE ONE WHO','WALKS BESIDE YOU']});
