from sound import *
mus=music();fx=np.zeros(N)
sea=bp(rg.normal(size=N),120,900);fx+=sea*(.05+.025*np.sin(2*np.pi*T/4.2))
add(fx,thud(70,.5),.14,.8);add(fx,splash(.8),.16,.8)
jet=bp(rg.normal(size=N),900,5000);fx+=jet*.06*np.clip((T-.15)/.2,0,1)*np.clip((12.5-T)/2,0,1)
f=lambda u:u if u<4 else 4+(u-4)+.17*(u-4)**2
n=0
for t in np.arange(1.5,12.2,.004):
    if f(min(t-1.5,10.7))>=n+.4:add(fx,whoosh(.25),t-.2,.16);add(fx,splash(),t+.22,.26);n+=1
for a in(5.6,8.0):add(fx,thud(75,.4),a,.7);add(fx,splash(.7),a,.6)
for j in range(7):add(fx,clang(),3+j*.5,.5 if j<6 else .8)
for j,q in enumerate((72,76,79,84)):add(fx,bell(m(q),.9),6.05+j*.07,.24)
for j in range(3):add(fx,splash(),6.65+(j+.4)/1.18+.2,.22)
add(fx,whoosh(.9),9.3,.7);add(fx,thud(85,.3),10.15,.5)
t=tt(2.6);add(fx,np.sin(2*np.pi*np.cumsum(150*np.exp(-t*.5))/SR)*np.minimum(1,t*3)*np.exp(-t*1.1),10.9,.28)
for j in range(26):add(fx,popp(180+260*rg.random()),11.4+j*.13+.05*rg.random(),.16*(1-j/30))
add(fx,splash(.9),12.45,.6)
finale(fx);save('boat',mus,fx)
