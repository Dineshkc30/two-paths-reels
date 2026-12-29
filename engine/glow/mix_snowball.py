from sound import *
mus=music();fx=np.zeros(N)
wind=bp(rg.normal(size=N),200,1100);fx+=wind*(.035+.02*np.sin(2*np.pi*T/5))
def crunch():
    t=tt(.16);return bp(rg.normal(size=len(t)),500,3500)*np.sin(np.pi*t/.16)*(.6+.4*np.sign(np.sin(2*np.pi*55*t)))
for a in np.arange(1.9,12.4,.37):add(fx,crunch(),a,.26+.02*a)
for i in range(14):
    a=1.75+i*.74+.42
    if a<12.5:add(fx,coin(1+.022*i),a,.26)
for a in(.45,.97):add(fx,thud(90,.15),a,.25)
for a in(2.6,3.6,4.5):add(fx,thud(100,.25),a+.1,.5)
for a in(5.0,5.5,6.1):add(fx,popp(480),a+.05,.5)
t=tt(3);add(fx,np.sin(2*np.pi*np.cumsum(420*np.exp(-t*.45))/SR)*np.minimum(1,t*2)*np.exp(-t*.8),8.4,.10)
for j in range(14):add(fx,popp(700+300*rg.random()),8.6+j*.19,.12)
r=np.linspace(0,1,int(1.8*SR));add(fx,bp(rg.normal(size=len(r)),60,300)*r**2,10.6,.5)
add(fx,thud(48,.9),12.6,.8);add(fx,whoosh(.6),13.1,.6);add(fx,thud(90,.3),13.9,.6)
for j,q in enumerate((76,79,84,88)):add(fx,bell(m(q),1.),13.9+j*.08,.2)
finale(fx);save('snowball',mus,fx)
