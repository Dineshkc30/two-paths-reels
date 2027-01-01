window.SUNX=820;window.MOONX=140;const FX=330,FS=.92,PK=[FX+14,GR-80],SUBS=[['TV',12],['MUSIC',9],['GYM',15],['APP',6]],MONTHLY=SUBS.reduce((a,s)=>a+s[1],0),TOP=i=>[1110,110+i*90],CT=i=>2.1+i*.42,CF=.12;
const MON=t=>Math.round(cl((t-1.6)/10.4)*60),CUT=i=>[lerp(PK[0],TOP(i)[0],CF),lerp(PK[1],TOP(i)[1],CF)];
function strAt(i,q){const T=TOP(i);return[lerp(PK[0],T[0],q),lerp(PK[1],T[1],q)]}
function tag(i,a=1){const[x,y]=strAt(i,.8);if(a>0){g.globalAlpha=a;pillTxt(SUBS[i][0]+' £'+SUBS[i][1],x,y,24,1,'rgba(20,30,56,.9)','#dfe8f7','rgba(150,200,255,.5)');g.globalAlpha=1}}
function flow(t,i,stop){for(let j=0;j<16;j++){const s=.3+i*.22+j*.72;if(s>stop||s>12.1)break;const q=(t-s)/.8;if(q>0&&q<1){const[x,y]=strAt(i,q);coinAt(x,y,15,q<.1?q*10:1)}}}
function strings(t,k,cut){for(let i=0;i<4;i++){const c=cut?P(t,CT(i),CT(i)+.6):0,col=mixc([200,215,240],[92,38,18],k);
 if(c<=0){line([PK,TOP(i)],3,col);tag(i)}else{const C=CUT(i),T=TOP(i);g.globalAlpha=1-c;line([PK,[C[0],C[1]+160*c*c]],3,col);g.globalAlpha=1;line([[lerp(C[0],T[0],c),lerp(C[1],T[1],c)],T],3,col);g.globalAlpha=1-c;const[x,y]=strAt(i,.8);pillTxt(SUBS[i][0]+' £'+SUBS[i][1],x,lerp(y,y+200,c*c),24,1,'rgba(20,30,56,.9)','#dfe8f7');g.globalAlpha=1}}}
function snip(x,y,a,o){g.globalAlpha=a;at(x,y,1,0,()=>{const c='#ffe3a8';glow('rgba(255,200,90,.9)',12);line([[-16,-16*o],[14,10*o]],5,c);line([[-16,16*o],[14,-10*o]],5,c);dot(-20,-19*o,6,c);dot(-20,19*o,6,c);noglow()});g.globalAlpha=1}
function tagsOver(t,cut){for(let i=0;i<4;i++)if(!cut||t<CT(i))tag(i)}
function topS(t){ground(t,0);const d=S(t,12.6,15),m=MON(t);strings(t,0,0);for(let i=0;i<4;i++)flow(t,i,99);tagsOver(t,0);
 let o={...DEF,tilt:-.25+.05*Math.sin(t*1.3),hl:[-20,-92],hr:[24,-96]};if(t>12.1)o=mixP(o,{...DEF,hl:[-64,-100],hr:[70,-100],tilt:.3},S(t,12.1,12.5));if(t>12.9)o=mixP(o,{...SIT,hl:[36,-86],hr:[44,-80]},S(t,13,13.8));
 fig({...o,x:FX,y:GR+2,s:FS,dim:d*.8});const e=S(t,12.3,12.5)*(1-S(t,13.6,14));if(e>0){g.globalAlpha=e;txt('EMPTY?!',FX,GR-262,30,'#ff8a7a',2);g.globalAlpha=1}
 dimTop(t,14.6);lab(t,0,'FORGETS THEM',RED,540,t<1.6?null:gbp(m*MONTHLY)+' gone')}
function bottom(t){const k=S(t,12.5,15.3),m=MON(t);ground(t,k);strings(t,k,1);for(let i=0;i<4;i++)flow(t,i,CT(i)-.1);tagsOver(t,1);
 const nc=Math.floor(m/3);for(let i=0;i<nc;i++){const c=Math.floor(i/5),r=i%5,b=i==nc-1?S(t,1.6+(i*3+3)/60*10.4,1.6+(i*3+3)/60*10.4+.2):1;coinAt(480+c*52,GR-16-r*15-30*(1-b),18)}
 let reach=0,ri=-1;for(let i=0;i<4;i++){const a=S(t,CT(i)-.35,CT(i)-.1)*(1-S(t,CT(i)+.1,CT(i)+.3));if(a>reach){reach=a;ri=i}}
 let o={...DEF,tilt:-.25+.05*Math.sin(t*1.3),hl:[-20,-92],hr:[24,-96]};if(t>1.6&&t<CT(3)+.4){const C=CUT(Math.max(ri,0));o=mixP({...DEF,tilt:-.4,hl:[-20,-92],hr:[50,-150],er:-1},{...DEF,lean:.12,tilt:-.5,hl:[-20,-92],hr:[(C[0]-FX)/FS,(C[1]-GR-2)/FS],er:-1},reach)}
 if(t>12.1)o=mixP(o,cheer(t),S(t,12.2,12.7));fig({...o,x:FX,y:GR+2,s:FS,k});
 for(let i=0;i<4;i++){const a=S(t,CT(i)-.3,CT(i)-.1)*(1-S(t,CT(i)+.15,CT(i)+.35));if(a>0){const C=CUT(i),op=1-S(t,CT(i)-.05,CT(i)+.05)*.8;snip(C[0]-6,C[1],a,op);burst(t,CT(i),C[0],C[1],10,60,['#ffe3a8','#fff'],.4)}}
 const ex=S(t,1.6,1.8)*(1-S(t,2.6,2.9));if(ex>0)pillTxt('!',FX+30,GR-270,36,ex,'#ff5a5a','#fff','rgba(255,80,80,.8)');
 burst(t,12.3,560,GR-70,30,240);motes(t,k);lab(t,0,'CANCELS UNUSED ONES',GOLD,540,t<1.6?null:gbp(m*MONTHLY)+' kept',k,1)}
go({title:'SAME £42 A MONTH, UNUSED.',size:58,clock:[[1.6,'MONTH 1'],[3.68,'YEAR 1'],[5.76,'YEAR 2'],[7.84,'YEAR 3'],[9.92,'YEAR 4'],[12,'YEAR 5']],c1:'SMALL STRINGS PULL',c2:'BIG MONEY AWAY.',q:['HOW MANY DO YOU','PAY FOR EACH MONTH?'],note:'Example: £42 a month for 5 years. Not financial advice.'});
